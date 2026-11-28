"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cloud, Terminal, Zap, ShieldCheck } from "lucide-react";
import { SiKubernetes } from "react-icons/si";

interface LoaderProps {
  children: React.ReactNode;
}

const SYSTEM_LOGS = [
  { threshold: 0, text: "[01/04] Initializing Cloud Architecture & Nodes..." },
  { threshold: 28, text: "[02/04] Booting Containerized Services & K8s Mesh..." },
  { threshold: 62, text: "[03/04] Syncing Telemetry & Interactive Visuals..." },
  { threshold: 90, text: "[04/04] All Systems Operational. Launching Experience..." },
];

export default function Loader({ children }: LoaderProps) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeLog, setActiveLog] = useState(SYSTEM_LOGS[0].text);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const startTime = Date.now();
    const duration = shouldReduceMotion ? 600 : 2000;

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
      }, shouldReduceMotion ? 150 : 400);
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
                duration: shouldReduceMotion ? 0.25 : 0.8,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFDF5] dark:bg-[#0F172A] text-[#1E293B] dark:text-[#F8FAFC] overflow-hidden select-none"
          >
            {/* Subtle Dot Grid & Ambient Violet-Cyan Core Glow */}
            <div className="absolute inset-0 bg-dot-grid opacity-55 dark:opacity-25 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/15 via-[#38BDF8]/12 to-[#10B981]/10 blur-3xl pointer-events-none" />

            {/* Top-Left HUD Telemetry */}
            <div className="absolute top-6 left-6 hidden sm:flex flex-col gap-1 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="font-bold text-[#1E293B] dark:text-white tracking-wider">
                  SYS.CORE // V2.6
                </span>
              </div>
              <span className="text-[10px] tracking-wider">
                HOST: KANKARIYA.PAGES.DEV
              </span>
            </div>

            {/* Top-Right HUD Telemetry */}
            <div className="absolute top-6 right-6 hidden sm:flex flex-col items-end gap-1 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#1E293B] dark:text-white tracking-wider">
                  REGION: AP-SOUTH-1
                </span>
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
              </div>
              <span className="text-[10px] tracking-wider">
                LATENCY: 12ms · SECURE TLS
              </span>
            </div>

            {/* Bottom-Left Cluster Status */}
            <div className="absolute bottom-7 left-6 hidden sm:flex items-center gap-2.5 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#10B981] font-bold tracking-wider">
                PROD
              </span>
              <span className="tracking-wider">KUBERNETES CLUSTER ACTIVE</span>
            </div>

            {/* Skip Intro Control */}
            <button
              type="button"
              onClick={() => setLoading(false)}
              className="absolute bottom-7 right-6 z-20 text-[10px] font-mono font-bold text-[#475569] dark:text-[#CBD5E1] hover:text-white bg-white dark:bg-[#1E293B] hover:bg-[#8B5CF6] border border-[#CBD5E1] dark:border-[#334155] hover:border-[#8B5CF6] px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              SKIP INTRO [ESC]
            </button>

            {/* Sleek Bottom Hairline Progress Accent */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E2E8F0] dark:bg-[#1E293B]">
              <div
                className="h-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#0EA5E9] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Central Orbital Core & Boot HUD */}
            <motion.div
              exit={{
                y: shouldReduceMotion ? 0 : -45,
                opacity: 0,
                transition: { duration: 0.3, ease: "easeIn" },
              }}
              className="flex flex-col items-center justify-center z-10 px-4 max-w-lg w-full"
            >
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-5 flex items-center justify-center">
                {/* Outer Radar Pulse Ring */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { scale: [1, 1.1, 1], opacity: [0.3, 0.65, 0.3] }
                  }
                  transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#8B5CF6]/40 bg-[#8B5CF6]/[0.03]"
                />

                {/* Outer Gyro Ring with Cardinal Nodes */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
                  className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[#1E293B]/15 dark:border-white/15 flex items-center justify-center"
                >
                  <span className="absolute -top-1 w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                  <span className="absolute -bottom-1 w-2 h-2 rounded-full bg-[#0EA5E9] shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
                  <span className="absolute -left-1 w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  <span className="absolute -right-1 w-2 h-2 rounded-full bg-[#6366F1] shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                </motion.div>

                {/* Counter-Clockwise Fine Dotted Orbital Ring */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-dotted border-[#0EA5E9]/60"
                />

                {/* Clockwise Precision Arc Ring */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 5.5, ease: "linear" }}
                  className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-transparent border-t-[#8B5CF6] border-r-[#38BDF8]"
                />

                {/* Orbiting Satellite Badges */}
                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [-3, 3, -3] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-2 right-0 sm:right-2 z-20 flex items-center gap-1.5 bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] px-2.5 py-0.5 rounded-full shadow-xs text-[10px] font-mono font-bold text-[#1E293B] dark:text-white"
                >
                  <SiKubernetes className="text-[#326ce5] text-xs" />
                  <span>K8s</span>
                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? {} : { y: [3, -3, 3] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 0.4 }}
                  className="absolute -bottom-1 left-0 sm:left-1 z-20 flex items-center gap-1.5 bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] px-2.5 py-0.5 rounded-full shadow-xs text-[10px] font-mono font-bold text-[#0284C7] dark:text-[#38BDF8]"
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
                              height: [h * 0.4, h, h * 0.35],
                              opacity: [0.35, 0.75, 0.35],
                            }
                      }
                      transition={{
                        repeat: Infinity,
                        duration: 0.95 + i * 0.12,
                        ease: "easeInOut",
                      }}
                      className="w-[3px] rounded-full bg-gradient-to-t from-[#8B5CF6] to-[#38BDF8] opacity-50"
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
                  className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#8B5CF6] to-[#0EA5E9] border border-white/30 shadow-[0_0_28px_rgba(139,92,246,0.45)] flex items-center justify-center text-white"
                >
                  <Zap className="w-6 h-6 text-white -rotate-45" strokeWidth={2.2} />
                </motion.div>
              </div>

              {/* Role Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] shadow-xs mb-3"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#334155] dark:text-[#E2E8F0]">
                  CLOUD &amp; DEVOPS ARCHITECT
                </span>
              </motion.div>

              {/* Crisp Name Reveal */}
              <div className="flex flex-wrap justify-center gap-[2px] sm:gap-[4px] mt-1 mb-4">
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
                    className={`text-xl sm:text-3xl font-black tracking-[0.08em] font-heading uppercase ${
                      letter === " " ? "w-2 sm:w-3" : "text-[#1E293B] dark:text-white"
                    }`}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Crisp Progress HUD */}
              <div className="w-full max-w-md mt-1 flex flex-col items-center">
                <div className="w-full flex justify-between items-end mb-2 px-0.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#8B5CF6] dark:text-[#A78BFA]">
                    <Terminal className="w-3.5 h-3.5" />
                    <span className="tracking-wider">BOOTING SYSTEM</span>
                  </div>
                  <div className="flex items-baseline gap-0.5 font-mono tabular-nums">
                    <span className="text-2xl sm:text-3xl font-black text-[#1E293B] dark:text-white tracking-tight">
                      {progress.toString().padStart(3, "0")}
                    </span>
                    <span className="text-xs font-bold text-[#8B5CF6] dark:text-[#A78BFA]">
                      %
                    </span>
                  </div>
                </div>

                {/* High-Definition Progress Bar */}
                <div className="w-full h-3.5 rounded-full bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] p-[2px] overflow-hidden shadow-xs relative">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] via-[#0EA5E9] to-[#10B981] relative overflow-hidden transition-all duration-75"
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

                {/* Realtime Telemetry Terminal Line */}
                <div className="w-full mt-3 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#1E293B]/90 border border-[#E2E8F0] dark:border-[#334155] flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] shadow-xs">
                  <div className="flex items-center gap-2 truncate">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    <span className="truncate text-[#1E293B] dark:text-[#E2E8F0] font-semibold">
                      {activeLog}
                    </span>
                  </div>
                  <span className="shrink-0 text-[10px] text-[#8B5CF6] dark:text-[#A78BFA] ml-2 hidden sm:inline">
                    {progress < 100 ? "COMPUTING..." : "READY"}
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
