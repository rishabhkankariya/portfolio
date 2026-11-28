"use client";

import React from "react";
import { Cloud, Container, GitBranch, Code2 } from "lucide-react";
import { Spotlight } from "../motion-primitives/Spotlight";

const disciplines = [
  {
    num: "01",
    title: "Cloud Infrastructure",
    desc: "Designing highly available AWS and Azure environments with Terraform IaC, VPC networking, least-privilege IAM policies, and compute optimization.",
    icon: <Cloud className="w-5 h-5" />,
    accent: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/25",
    stack: ["AWS EC2", "VPC & IAM", "Terraform", "Azure & S3"],
  },
  {
    num: "02",
    title: "Container Orchestration",
    desc: "Packaging microservices into minimal multi-stage Docker images and orchestrating workloads using self-healing Kubernetes clusters and Nginx ingress.",
    icon: <Container className="w-5 h-5" />,
    accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
    stack: ["Kubernetes", "Docker", "Nginx", "Linux Systems"],
  },
  {
    num: "03",
    title: "CI/CD & GitOps Automation",
    desc: "Building deterministic delivery pipelines with GitHub Actions, ArgoCD synchronization, automated test gates, and zero-downtime rollouts.",
    icon: <GitBranch className="w-5 h-5" />,
    accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
    stack: ["GitHub Actions", "ArgoCD", "CI Pipelines", "Bash"],
  },
  {
    num: "04",
    title: "Full-Stack Engineering",
    desc: "Delivering responsive, accessible web applications and high-throughput APIs using Next.js, React, TypeScript, and relational MySQL data models.",
    icon: <Code2 className="w-5 h-5" />,
    accent: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25",
    stack: ["React", "Next.js", "TypeScript", "MySQL & REST"],
  },
];

export default function Scene04Capabilities() {
  return (
    <section
      id="capabilities"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              Technical Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              Core Disciplines
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            Four specialized engineering domains powering scalable, self-healing cloud architectures.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {disciplines.map((item) => (
            <Spotlight
              key={item.num}
              className="architect-card p-6 sm:p-8 flex flex-col justify-between h-full group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center ${item.accent}`}
                  >
                    {item.icon}
                  </div>
                  <span className="text-2xl font-mono font-bold text-[var(--text-muted)]/40 group-hover:text-blue-500 transition-colors">
                    {item.num}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-color)] mb-2.5 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-color)]">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Spotlight>
          ))}
        </div>
      </div>
    </section>
  );
}
