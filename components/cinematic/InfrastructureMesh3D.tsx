"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, Globe } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function InfrastructureMesh3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsPaused(true);
      isPausedRef.current = true;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const isDark = theme === "dark";
    const scene = new THREE.Scene();

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 260;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 5.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1.65;

    // 1. Wireframe Geodesic Sphere
    const sphereGeo = new THREE.SphereGeometry(radius, 24, 18);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x1e3a8a : 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.22 : 0.18,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // 2. Fibonacci Surface Point Cloud
    const pointCount = 360;
    const pts = new Float32Array(pointCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < pointCount; i++) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts[i * 3] = Math.cos(theta) * rAtY * radius;
      pts[i * 3 + 1] = y * radius;
      pts[i * 3 + 2] = Math.sin(theta) * rAtY * radius;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      size: 0.045,
      transparent: true,
      opacity: isDark ? 0.75 : 0.65,
    });
    globeGroup.add(new THREE.Points(pointsGeo, pointsMat));

    // 3. Global Edge Nodes & Great-Circle Arcs
    const latLonToVec3 = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    };

    const regions = [
      latLonToVec3(19.07, 72.87, radius),   // AP-SOUTH-1 (Mumbai/Pune)
      latLonToVec3(38.9, -77.0, radius),   // US-EAST-1 (Virginia)
      latLonToVec3(53.3, -6.2, radius),    // EU-WEST-1 (Dublin)
      latLonToVec3(35.6, 139.7, radius),   // AP-NORTHEAST-1 (Tokyo)
      latLonToVec3(1.35, 103.8, radius),   // AP-SOUTHEAST-1 (Singapore)
    ];

    const markerGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    regions.forEach((pos) => {
      const m = new THREE.Mesh(markerGeo, markerMat);
      m.position.copy(pos);
      globeGroup.add(m);
    });

    const arcPairs = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 2],
      [3, 4],
    ];

    const packets: Array<{ curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number; offset: number }> = [];
    const packetGeo = new THREE.SphereGeometry(0.042, 8, 8);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    arcPairs.forEach(([a, b], idx) => {
      const start = regions[a];
      const end = regions[b];
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.38);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const curvePts = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
      const arcMat = new THREE.LineBasicMaterial({
        color: isDark ? 0x38bdf8 : 0x2563eb,
        transparent: true,
        opacity: 0.45,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      const pMesh = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(pMesh);
      packets.push({ curve, mesh: pMesh, speed: 0.35 + idx * 0.05, offset: idx * 0.18 });
    });

    // Drag interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0.8;
    let rotX = 0.25;

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      rotY += (e.clientX - prevX) * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {}
    };

    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let animId = 0;
    let simTime = 0;
    let lastNow = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (!isVisible) return;

      if (!isPausedRef.current) {
        simTime += dt;
        if (!isDragging) {
          rotY += dt * 0.22;
        }
        packets.forEach((p) => {
          const t = (simTime * p.speed + p.offset) % 1;
          p.mesh.position.copy(p.curve.getPointAt(t));
        });
      }

      globeGroup.rotation.y = rotY;
      globeGroup.rotation.x = rotX;
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [theme]);

  return (
    <div className="relative w-full h-[250px] sm:h-[280px] rounded-2xl bg-[var(--bg-secondary)]/70 border border-[var(--border-color)] overflow-hidden">
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-2.5 py-1 rounded-md bg-[var(--bg-card)]/85 backdrop-blur-md border border-[var(--border-color)] text-[10px] font-mono font-semibold text-[var(--text-color)]">
        <Globe className="w-3 h-3 text-cyan-500" />
        <span>GLOBAL EDGE MESH · 5 REGIONS</span>
      </div>

      <button
        type="button"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? "Resume globe rotation" : "Pause globe rotation"}
        className="absolute top-3 right-3 z-10 w-7 h-7 rounded-lg bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-color)] hover:border-blue-500 text-[var(--text-secondary)] hover:text-[var(--text-color)] flex items-center justify-center transition-colors cursor-pointer"
      >
        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>

      {webglError ? (
        <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[var(--text-muted)]">
          Multi-Region Edge Topology Active
        </div>
      ) : (
        <div
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
          aria-label="Interactive 3D Multi-Region Cloud Edge Mesh"
        />
      )}
    </div>
  );
}
