"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  FileDown,
  ShieldCheck,
  Infinity as InfinityIcon,
  Maximize2,
  Server,
  Cloud,
  Boxes,
} from "lucide-react";
import { Button } from "../ui/Button";
import { Spotlight } from "../motion-primitives/Spotlight";
import { AnimatedTabs } from "../motion-primitives/AnimatedTabs";
import CloudCore3D from "./CloudCore3D";
import CloudArchitectureDiagram from "./CloudArchitectureDiagram";

export default function Scene01Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [visualMode, setVisualMode] = useState<"3d" | "topology">("3d");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="cinematic-scene relative w-full pt-24 sm:pt-28 pb-10 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center z-10">
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-4">
          <div className="hero-stagger">
            <span className="tech-badge text-blue-600 dark:text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>SYSTEM ARCHITECTURE · CLOUD &amp; DEVOPS</span>
            </span>
          </div>

          <h1 className="hero-stagger text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-extrabold text-[var(--text-color)] tracking-tight leading-[1.08]">
            Cloud Architecture <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
              Built for Scale
            </span>{" "}
            <br />
            &amp; High Reliability
          </h1>

          <p className="hero-stagger text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
            Designing production-grade, fault-tolerant infrastructure across AWS and Azure—combining containerized Kubernetes workloads, declarative Terraform IaC, and zero-downtime CI/CD automation.
          </p>

          {/* 4 Capability Pillars */}
          <div className="hero-stagger grid grid-cols-2 gap-2.5 w-full max-w-lg pt-1">
            {[
              {
                label: "Scalable & Elastic",
                icon: <Maximize2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />,
              },
              {
                label: "Secure by Design",
                icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />,
              },
              {
                label: "Highly Available",
                icon: <Server className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />,
              },
              {
                label: "GitOps Automated",
                icon: <InfinityIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-2xs"
              >
                <div className="w-7 h-7 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <span className="text-xs font-semibold text-[var(--text-color)]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Actions */}
          <div className="hero-stagger pt-2 flex flex-wrap items-center gap-3">
            <Button href="#projects" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
              Explore Selected Works
            </Button>

            <Button
              href="/Profile (1).pdf"
              variant="secondary"
              external
              icon={<FileDown className="w-4 h-4" />}
            >
              Download Resume
            </Button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Cluster Core & Architecture Topology */}
        <div className="hero-stagger lg:col-span-6 w-full flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[490px] flex items-center justify-between gap-2 mb-3">
            <AnimatedTabs
              tabs={[
                { id: "3d", label: "3D Cluster Core" },
                { id: "topology", label: "AWS Topology" },
              ]}
              activeTab={visualMode}
              onChange={(id) => setVisualMode(id as "3d" | "topology")}
            />

            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono font-medium text-[var(--text-muted)]">
              {visualMode === "3d" ? (
                <>
                  <Boxes className="w-3.5 h-3.5 text-blue-500" />
                  <span>Three.js WebGL</span>
                </>
              ) : (
                <>
                  <Cloud className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Multi-AZ Blueprint</span>
                </>
              )}
            </span>
          </div>

          <Spotlight className="architect-card w-full max-w-[490px] p-4 sm:p-5">
            {visualMode === "3d" ? <CloudCore3D /> : <CloudArchitectureDiagram />}
          </Spotlight>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="w-full max-w-6xl mx-auto flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] pt-5 mt-8 border-t border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="tracking-wider uppercase font-medium">
            All Systems Operational · Production Ready
          </span>
        </div>

        <div className="hidden sm:block tracking-wider uppercase">
          Rishabh Kankariya · Cloud &amp; DevOps
        </div>
      </div>
    </section>
  );
}
