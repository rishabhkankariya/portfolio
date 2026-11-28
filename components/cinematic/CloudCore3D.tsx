"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, RotateCcw, Box } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface CloudCore3DProps {
  className?: string;
}

export default function CloudCore3D({ className = "" }: CloudCore3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const isPausedRef = useRef(false);
  const resetTriggerRef = useRef(0);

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
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const isDark = theme === "dark";
    const scene = new THREE.Scene();

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(isDark ? 0x94a3b8 : 0xffffff, isDark ? 0.9 : 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x3b82f6, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 2.0);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const emeraldFill = new THREE.PointLight(0x10b981, 1.8, 12);
    emeraldFill.position.set(0, 3, -3);
    scene.add(emeraldFill);

    // Root Cluster Group
    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    // 1. Inner Glowing Core Octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.78, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x2563eb,
      emissiveIntensity: 0.85,
      metalness: 0.35,
      roughness: 0.15,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    clusterGroup.add(innerCore);

    // 2. Sculpted Outer Geodesic Crystal Shell
    const shellGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x1e3a8a : 0x2563eb,
      metalness: 0.25,
      roughness: 0.12,
      transmission: 0.45,
      transparent: true,
      opacity: isDark ? 0.42 : 0.32,
      ior: 1.45,
      thickness: 0.6,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    clusterGroup.add(shellMesh);

    // 3. Precision Wireframe Lattice Cage
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.35 : 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    clusterGroup.add(wireMesh);

    // 4. Three Orthogonal Gyroscopic Orbital Rings
    const createRing = (radius: number, tube: number, color: number, rotX: number, rotY: number) => {
      const ringGeo = new THREE.TorusGeometry(radius, tube, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        metalness: 0.7,
        roughness: 0.25,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(rotX, rotY, 0);
      return ring;
    };

    const ring1 = createRing(2.05, 0.018, 0x3b82f6, Math.PI / 2.4, 0.35);
    const ring2 = createRing(2.35, 0.014, 0x06b6d4, -Math.PI / 3.1, -0.5);
    const ring3 = createRing(2.65, 0.012, 0x10b981, Math.PI / 6, 0.9);
    clusterGroup.add(ring1, ring2, ring3);

    // 5. Six Orbiting Kubernetes Pod Nodes + Dynamic Data Links
    const podConfigs = [
      { radius: 2.05, speed: 0.55, phase: 0, tilt: 0.35, color: 0x3b82f6 },
      { radius: 2.05, speed: 0.55, phase: Math.PI, tilt: 0.35, color: 0x38bdf8 },
      { radius: 2.35, speed: -0.42, phase: 0.8, tilt: -0.65, color: 0x06b6d4 },
      { radius: 2.35, speed: -0.42, phase: 0.8 + Math.PI, tilt: -0.65, color: 0x6366f1 },
      { radius: 2.65, speed: 0.34, phase: 1.6, tilt: 0.95, color: 0x10b981 },
      { radius: 2.65, speed: 0.34, phase: 1.6 + Math.PI, tilt: 0.95, color: 0x34d399 },
    ];

    const podGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    const podEdgeGeo = new THREE.EdgesGeometry(podGeo);

    const pods = podConfigs.map((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.45,
        metalness: 0.5,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(podGeo, mat);
      const edge = new THREE.LineSegments(
        podEdgeGeo,
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })
      );
      mesh.add(edge);
      clusterGroup.add(mesh);

      // Data link line from center to pod
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(1, 0, 0),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: isDark ? 0.4 : 0.55,
      });
      const linkLine = new THREE.Line(lineGeo, lineMat);
      clusterGroup.add(linkLine);

      return { mesh, linkLine, cfg };
    });

    // 6. Subtle Ambient Particle Matrix
    const starCount = 120;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 3.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      size: 0.04,
      transparent: true,
      opacity: isDark ? 0.55 : 0.4,
    });
    const starField = new THREE.Points(starsGeo, starsMat);
    clusterGroup.add(starField);

    // Interactive Drag & Hover Orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.22;
    let targetRotY = -0.35;
    let currentRotX = 0.22;
    let currentRotY = -0.35;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    let lastResetCount = resetTriggerRef.current;

    const dom = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      hoverOffsetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;
      hoverOffsetY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.35;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX + dy * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {}
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointerleave", () => {
      hoverOffsetX = 0;
      hoverOffsetY = 0;
    });

    // ResizeObserver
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

    // IntersectionObserver to pause rendering when offscreen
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

    const updatePods = (t: number) => {
      pods.forEach(({ mesh, linkLine, cfg }, idx) => {
        const angle = t * cfg.speed + cfg.phase;
        const x = Math.cos(angle) * cfg.radius;
        const z = Math.sin(angle) * cfg.radius;
        const y = Math.sin(angle + idx) * Math.sin(cfg.tilt) * cfg.radius * 0.55;

        mesh.position.set(x, y, z);
        mesh.rotation.x = t * 0.9 + idx;
        mesh.rotation.y = t * 1.1;

        const positions = linkLine.geometry.attributes.position as THREE.BufferAttribute;
        positions.setXYZ(1, x, y, z);
        positions.needsUpdate = true;
      });
    };

    updatePods(0);

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      if (!isVisible) return;

      if (resetTriggerRef.current !== lastResetCount) {
        lastResetCount = resetTriggerRef.current;
        targetRotX = 0.22;
        targetRotY = -0.35;
      }

      if (!isPausedRef.current) {
        simTime += dt;
        if (!isDragging) {
          targetRotY += dt * 0.22;
        }
        innerCore.rotation.y = simTime * 0.9;
        innerCore.rotation.x = simTime * 0.5;
        shellMesh.rotation.y = -simTime * 0.28;
        wireMesh.rotation.y = -simTime * 0.28;
        ring1.rotation.z = simTime * 0.35;
        ring2.rotation.z = -simTime * 0.28;
        ring3.rotation.x = Math.PI / 6 + Math.sin(simTime * 0.5) * 0.15;
        starField.rotation.y = simTime * 0.05;
        updatePods(simTime);
      }

      currentRotX += (targetRotX + hoverOffsetX - currentRotX) * 0.08;
      currentRotY += (targetRotY + hoverOffsetY - currentRotY) * 0.08;
      clusterGroup.rotation.x = currentRotX;
      clusterGroup.rotation.y = currentRotY;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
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
    <div className={`relative w-full h-full flex flex-col justify-between ${className}`}>
      {/* Top Telemetry Overlay */}
      <div className="flex items-center justify-between px-1 pb-2 text-[11px] font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-[var(--text-color)]">
            K8S CLUSTER // 6 PODS
          </span>
        </div>
        <span className="text-[10px] tracking-wider uppercase text-blue-600 dark:text-cyan-400 font-semibold">
          Interactive 3D
        </span>
      </div>

      {/* WebGL 3D Canvas Container */}
      <div className="relative w-full h-[300px] sm:h-[330px] rounded-xl bg-[var(--bg-secondary)]/60 border border-[var(--border-color)] overflow-hidden">
        {webglError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2">
            <Box className="w-8 h-8 text-blue-500" />
            <p className="text-xs font-mono text-[var(--text-secondary)]">
              3D Cluster Topology Active (WebGL Context Unavailable)
            </p>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
            aria-label="Interactive 3D Kubernetes Cluster Core. Drag to rotate."
          />
        )}

        {/* Bottom Canvas Controls & Hint */}
        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-[var(--bg-card)]/85 backdrop-blur-md border border-[var(--border-color)] text-[10px] font-mono text-[var(--text-muted)]">
            Drag to orbit · 3 AZs
          </span>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                resetTriggerRef.current += 1;
              }}
              aria-label="Reset 3D view"
              title="Reset 3D view"
              className="w-7 h-7 rounded-lg bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-color)] hover:border-blue-500 text-[var(--text-secondary)] hover:text-[var(--text-color)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume 3D rotation" : "Pause 3D rotation"}
              title={isPaused ? "Resume 3D rotation" : "Pause 3D rotation"}
              className="w-7 h-7 rounded-lg bg-[var(--bg-card)]/90 backdrop-blur-md border border-[var(--border-color)] hover:border-blue-500 text-[var(--text-secondary)] hover:text-[var(--text-color)] flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Pod Health Bar */}
      <div className="grid grid-cols-3 gap-2 pt-3">
        {[
          { label: "Control Plane", value: "Healthy", dot: "bg-emerald-500" },
          { label: "Ingress TLS", value: "v1.3 Active", dot: "bg-blue-500" },
          { label: "Auto-Scale", value: "HPA Ready", dot: "bg-cyan-500" },
        ].map((item) => (
          <div
            key={item.label}
            className="px-2.5 py-2 rounded-lg bg-[var(--bg-secondary)]/70 border border-[var(--border-color)]"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--text-muted)]">
              <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
              <span className="truncate">{item.label}</span>
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-color)] mt-0.5 truncate">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
