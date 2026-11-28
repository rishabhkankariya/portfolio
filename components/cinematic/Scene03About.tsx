"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { Spotlight } from "../motion-primitives/Spotlight";

export default function Scene03About() {
  return (
    <section
      id="about"
      className="cinematic-scene min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="tech-badge text-blue-600 dark:text-cyan-400 mb-3">
              Background &amp; Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-color)] tracking-tight">
              About &amp; Practice
            </h2>
          </div>

          <span className="text-xs font-mono text-[var(--text-muted)]">
            ZONE OF ENGINEERING INNOVATORS (ZEN)
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-color)] tracking-tight leading-tight">
              Engineering cloud platforms with{" "}
              <span className="text-blue-600 dark:text-cyan-400">
                precision and resilience.
              </span>
            </h3>

            <div className="space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I am a <strong className="text-[var(--text-color)] font-semibold">B.Tech Computer Science and Engineering</strong> student at MIT-ADT University and serve as the{" "}
                <strong className="text-[var(--text-color)] font-semibold">Technical Secretary</strong> at the Zone of Engineering Innovators (ZEN).
              </p>
              <p>
                My engineering focus centers on cloud-native architecture: provisioning multi-tier AWS and Azure deployments, automating CI/CD workflows with GitHub Actions, containerizing microservices with Docker, and operating resilient Kubernetes clusters.
              </p>
              <p className="text-sm sm:text-base text-[var(--text-muted)]">
                Modern software infrastructure should be declarative, observable, cost-efficient, and secure by default.
              </p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <Button href="#contact" variant="primary" icon={<Mail className="w-4 h-4" />}>
                Let&apos;s Collaborate
              </Button>

              <Button
                href="#capabilities"
                variant="secondary"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                View Core Disciplines
              </Button>
            </div>
          </div>

          {/* Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <Spotlight className="architect-card w-full max-w-[400px] p-3.5 flex flex-col justify-between group">
              <div className="relative w-full aspect-[3/3.7] rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)]">
                <Image
                  src="/images/rishabh-about.jpg"
                  alt="Portrait of Rishabh Kankariya, Cloud and DevOps Engineer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="w-full flex items-center justify-between pt-3.5 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono font-semibold text-[var(--text-color)]">
                    Rishabh Kankariya
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[10px] font-mono font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>OPEN FOR ROLES</span>
                </span>
              </div>
            </Spotlight>
          </div>
        </div>
      </div>
    </section>
  );
}
