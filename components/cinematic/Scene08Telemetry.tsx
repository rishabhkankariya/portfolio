"use client";

import React from "react";
import { Server, ShieldCheck, Rocket, Clock, Gauge } from "lucide-react";
import { CountUp } from "../CountUp";
import InfrastructureMesh3D from "./InfrastructureMesh3D";

export default function Scene08Telemetry() {
  const metrics = [
    {
      label: "High Availability SLA",
      sublabel: "Self-healing pod replicas & health checks",
      value: 99.9,
      suffix: "%",
      decimals: 1,
      icon: <Clock className="w-4 h-4" />,
      accent: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25",
    },
    {
      label: "CI/CD Pipeline Speed",
      sublabel: "Automated test, build & container publish",
      value: 3,
      prefix: "< ",
      suffix: " min",
      decimals: 0,
      icon: <Rocket className="w-4 h-4" />,
      accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    },
    {
      label: "Security & TLS Grade",
      sublabel: "IAM least-privilege & hardened reverse proxy",
      textValue: "A+",
      icon: <ShieldCheck className="w-4 h-4" />,
      accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    },
    {
      label: "Declarative IaC Coverage",
      sublabel: "Version-controlled Terraform state sync",
      value: 100,
      suffix: "%",
      decimals: 0,
      icon: <Server className="w-4 h-4" />,
      accent: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25",
    },
  ];

  return (
    <section
      id="telemetry"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              <Gauge className="w-3.5 h-3.5" />
              <span>Cloud Reliability · Benchmarks</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Infrastructure Telemetry
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Production benchmarks for continuous delivery, multi-region edge routing, and resilient container workloads.
          </p>
        </div>

        {/* Main Bento Card */}
        <div className="architect-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Narrative + 3D Mesh */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>GITOPS &amp; MULTI-REGION BENCHMARK</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-color)] tracking-tight leading-snug">
                Multi-Tier Cloud Architecture &amp; GitOps CI/CD Delivery
              </h3>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Architected with declarative Terraform modules, multi-stage Docker containerization, automated GitHub Actions test harnesses, Nginx reverse proxy balancing, and Prometheus observability.
              </p>

              {/* Interactive Three.js Global Edge Mesh */}
              <InfrastructureMesh3D />

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "AWS EC2 & S3",
                  "Kubernetes & EKS",
                  "Docker Multi-Stage",
                  "Terraform IaC",
                  "GitHub Actions",
                  "Nginx & TLS 1.3",
                  "Prometheus & Grafana",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: 4 Metric Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/65 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center ${m.accent}`}
                    >
                      {m.icon}
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[var(--text-color)] tracking-tight tabular-nums">
                      {m.textValue ? (
                        m.textValue
                      ) : (
                        <CountUp
                          end={m.value!}
                          decimals={m.decimals}
                          prefix={m.prefix}
                          suffix={m.suffix}
                        />
                      )}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-color)] mt-1">
                      {m.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug">
                      {m.sublabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
