"use client";

import React from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

export default function ParallaxBackground() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    restDelta: 0.001,
  });

  const orb1Y = useTransform(smoothScroll, [0, 1], ["0px", "220px"]);
  const orb2Y = useTransform(smoothScroll, [0, 1], ["0px", "-240px"]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-30 overflow-hidden select-none"
    >
      {/* Subtle Precision Architectural Line Grid */}
      <div className="absolute inset-0 bg-architect-grid opacity-100" />

      {/* Radial Top Atmospheric Cobalt Glow */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: orb1Y }}
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-gradient-to-b from-blue-500/[0.08] via-cyan-500/[0.04] to-transparent dark:from-blue-500/[0.12] dark:via-cyan-500/[0.06] blur-3xl"
      />

      {/* Secondary Ambient Horizon Glow */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: orb2Y }}
        className="absolute bottom-[-180px] right-[-120px] w-[620px] h-[620px] rounded-full bg-gradient-to-tr from-indigo-500/[0.06] via-cyan-500/[0.05] to-transparent dark:from-indigo-500/[0.10] dark:via-emerald-500/[0.04] blur-3xl"
      />
    </div>
  );
}
