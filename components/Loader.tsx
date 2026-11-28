"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cloud, Terminal, Zap, ShieldCheck } from "lucide-react";
import { SiKubernetes } from "react-icons/si";

interface LoaderProps {
  children: React.ReactNode;
}

const SYSTEM_LOGS = [
  { threshold: 0, text: "[01/04] Initializing Cloud Architecture & VPC Nodes..." },
  { threshold: 28, text: "[02/04] Booting Containerized Services & K8s Mesh..." },
  { threshold: 62, text: "[03/04] Syncing WebGL Telemetry & Visual Pipeline..." },
  { threshold: 90, text: "[04/04] All Systems Operational. Launching Experience..." },
];

export default function Loader({ children }: LoaderProps) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeLog, setActiveLog] = useState(SYSTEM_LOGS[0].text);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const startTime = Date.now();
    const duration = shouldReduceMotion ? 600 : 1950;

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min((elapsed / duration) * 100, 100);

      const eased = Math.round(
        rawProgress < 50
          ? Math.pow(rawProgress / 50, 1.25) * 50
          : 50 + Math.pow((rawProgress - 50) / 50, 0.8) * 50
      );

      const val = Math.min(eased, 100);
      setProgress(val);

      for (let i = SYSTEM_LOGS.length - 1; i >= 0; i--) {
        if (val >= SYSTEM_LOGS[i].threshold) {
          setActiveLog(SYSTEM_LOGS[i].text);
          break;
        }
      }

      if (val >= 100) {
        clearInterval(timer);
      }
    }, 24);

    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (progress === 100) {
      const exitTimer = setTimeout(() => {
        setLoading(false);
      }, shouldReduceMotion ? 150 : 380);
      return () => clearTimeout(exitTimer);
    }
  }, [progress, shouldReduceMotion]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLoading(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const nameLetters = "RISHABH KANKARIYA".split("");

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader-curtain"
            initial={{ y: "0%" }}
            exit={{
              y: shouldReduceMotion ? "0%" : "-100%",
              opacity: shouldReduceMotion ? 0 : 1,
              transition: {
                duration: shouldReduceMotion ? 0.25 : 0.78,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg-color)] text-[var(--text-color)] overflow-hidden select-none"
          >
            {/* Precision Architectural Grid + Radial Core Glow */}
            <div className="absolute inset-0 bg-architect-grid opacity-80 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-blue-600/14 via-cyan-500/10 to-emerald-500/10 blur-3xl pointer-events-none" />

            {/* Top-Left HUD Telemetry */}
            <div className="absolute top-6 left-6 hidden sm:flex flex-col gap-1 text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold text-[var(--text-color)] tracking-wider">
                  SYS.CORE // V2.6
                </span>
              </div>
              <span className="text-[10px] tracking-wider">
                HOST: KANKARIYA.PAGES.DEV
              </span>
            </div>

            {/* Top-Right HUD Telemetry */}
            <div className="absolute top-6 right-6 hidden sm:flex flex-col items-end gap-1 text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[var(--text-color)] tracking-wider">
                  REGION: AP-SOUTH-1
                </span>
                <span className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
              <span className="text-[10px] tracking-wider">
                LATENCY: 12ms · TLS 1.3
              </span>
            </div>

            {/* Bottom-Left Environment Pill */}
            <div className="absolute bottom-7 left-6 hidden sm:flex items-center gap-3 text-[11px] font-mono text-[var(--text-muted)]">
              <span className="px-2 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider">
                PROD
              </span>
              <span className="tracking-wider">KUBERNETES CLUSTER ACTIVE</span>
            </div>

            {/* Skip Intro Control */}
            <button
              type="button"
              onClick={() => setLoading(false)}
              className="absolute bottom-7 right-6 z-20 text-[11px] font-mono font-semibold text-[var(--text-secondary)] hover:text-white bg-[var(--bg-card)] hover:bg-blue-600 border border-[var(--border-strong)] hover:border-blue-600 px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              SKIP INTRO [ESC]
            </button>

            {/* Precision Bottom Hairline Progress Accent */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[var(--border-color)]">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Central Holographic Orbital Core */}
            <motion.div
              exit={{
                y: shouldReduceMotion ? 0 : -40,
                opacity: 0,
                transition: { duration: 0.3, ease: "easeIn" },
              }}
              className="flex flex-col items-center justify-center z-10 px-5 max-w-lg w-full"
            >
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-6 flex items-center justify-center">
                {/* Outer Precision Radar Aura */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }
                  }
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-dashed border-blue-500/35 bg-blue-500/[0.03]"
                />

                {/* Outer Telemetry Gyro Ring with Cardinal Nodes */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
                  className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[var(--border-strong)] flex items-center justify-center"
                >
                  <span className="absolute -top-1 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  <span className="absolute -bottom-1 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                  <span className="absolute -left-1 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="absolute -right-1 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
                </motion.div>

                {/* Counter-Clockwise Fine Dotted Orbital Ring */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 11, ease: "linear" }}
                  className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-dotted border-cyan-500/55"
                />

                {/* Clockwise Precision Arc Ring */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                  className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-transparent border-t-blue-500 border-r-cyan-400"
                />

                {/* Orbiting Satellite Telemetry Chips */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [-3, 3, -3] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
                  className="absolute -top-2 right-0 sm:right-2 z-20 flex items-center gap-1.5 bg-[var(--bg-card)]/95 backdrop-blur-md border border-[var(--border-strong)] px-2.5 py-1 rounded-md shadow-sm text-[10px] font-mono font-semibold text-[var(--text-color)]"
                >
                  <SiKubernetes className="text-blue-500 text-xs" />
                  <span>K8S MESH</span>
                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [3, -3, 3] }}
                  transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut", delay: 0.4 }}
                  className="absolute -bottom-1 left-0 sm:left-1 z-20 flex items-center gap-1.5 bg-[var(--bg-card)]/95 backdrop-blur-md border border-[var(--border-strong)] px-2.5 py-1 rounded-md shadow-sm text-[10px] font-mono font-semibold text-cyan-600 dark:text-cyan-400"
                >
                  <Cloud className="w-3 h-3" />
                  <span>CLOUD</span>
                </motion.div>

                {/* Crisp Telemetry Equalizer Bars */}
                <div className="absolute flex items-center justify-center gap-1 pointer-events-none">
                  {[16, 26, 36, 20, 30, 22, 14].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={
                        shouldReduceMotion
                          ? {}
                          : {
                              height: [h * 0.45, h, h * 0.35],
                              opacity: [0.35, 0.75, 0.35],
                            }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: 1.0 + i * 0.12,
                        ease: "easeInOut",
                      }}
                      className="w-[3px] rounded-full bg-gradient-to-t from-blue-600 to-cyan-400 opacity-50"
                      style={{ height: h }}
                    />
                  ))}
                </div>

                {/* Central Sculpted Precision Core */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: [1, 1.06, 1],
                          rotate: [45, 135, 225, 315, 405],
                        }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 8,
                    ease: "linear",
                  }}
                  className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 border border-white/25 shadow-[0_0_32px_rgba(37,99,235,0.45)] flex items-center justify-center text-white"
                >
                  <Zap className="w-6 h-6 text-white -rotate-45" strokeWidth={2.2} />
                </motion.div>
              </div>

              {/* Role Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-xs mb-3"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Cloud &amp; DevOps Architect
                </span>
              </motion.div>

              {/* Crisp Name Reveal */}
              <div className="flex flex-wrap justify-center gap-[2px] sm:gap-[3px] mt-1 mb-5">
                {nameLetters.map((letter, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.02,
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`text-xl sm:text-3xl font-extrabold tracking-[0.08em] font-heading uppercase ${
                      letter === " " ? "w-2 sm:w-3" : "text-[var(--text-color)]"
                    }`}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Precision Progress Telemetry HUD */}
              <div className="w-full max-w-md flex flex-col items-center">
                <div className="w-full flex justify-between items-end mb-2 px-0.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-600 dark:text-cyan-400">
                    <Terminal className="w-3.5 h-3.5" />
                    <span className="tracking-wider">BOOTING SYSTEM</span>
                  </div>
                  <div className="flex items-baseline gap-0.5 font-mono tabular-nums">
                    <span className="text-2xl sm:text-3xl font-bold text-[var(--text-color)] tracking-tight">
                      {progress.toString().padStart(3, "0")}
                    </span>
                    <span className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                      %
                    </span>
                  </div>
                </div>

                {/* High-Definition Sleek Progress Track */}
                <div className="w-full h-3 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-strong)] p-[2px] overflow-hidden relative">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400 relative overflow-hidden transition-all duration-75"
                    style={{ width: `${progress}%` }}
                  >
                    {!shouldReduceMotion && (
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ repeat: Infinity, duration: 1.3, ease: "linear" }}
                        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-12"
                      />
                    )}
                  </div>
                </div>

                {/* Live Telemetry Terminal Line */}
                <div className="w-full mt-3 px-3.5 py-2 rounded-xl bg-[var(--bg-card)]/90 border border-[var(--border-color)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] shadow-xs">
                  <div className="flex items-center gap-2 truncate">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate text-[var(--text-secondary)] font-medium">
                      {activeLog}
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] tracking-wider text-blue-600 dark:text-cyan-400 ml-2 hidden sm:inline">
                    {progress < 100 ? "SYNCING" : "READY"}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}
