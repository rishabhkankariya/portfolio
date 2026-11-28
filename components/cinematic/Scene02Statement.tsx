"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { Code2 } from "lucide-react";

export default function Scene02Statement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  const opacity = useTransform(smoothProgress, [0.1, 0.45, 0.85], [0.45, 1, 0.45]);
  const scale = useTransform(smoothProgress, [0.1, 0.5, 0.9], [0.97, 1, 0.97]);
  const y = useTransform(smoothProgress, [0.1, 0.9], [28, -28]);

  return (
    <section
      ref={containerRef}
      className="cinematic-scene min-h-[75vh] flex flex-col justify-center items-center text-center relative overflow-hidden"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-8">
        <motion.div
          style={shouldReduceMotion ? {} : { opacity, scale, y }}
          className="flex flex-col items-center gap-6"
        >
          <span className="tech-badge text-blue-600 dark:text-cyan-400">
            <Code2 className="w-3.5 h-3.5" />
            <span>Infrastructure Philosophy</span>
          </span>

          <h2 className="statement-headline text-[var(--text-color)] max-w-4xl font-extrabold tracking-tight">
            Cloud systems should be{" "}
            <span className="text-blue-600 dark:text-blue-400">invisible,</span>{" "}
            <span className="text-cyan-600 dark:text-cyan-400">automated,</span>{" "}
            and{" "}
            <span className="relative inline-block text-emerald-600 dark:text-emerald-400">
              unbreakable.
              <span
                aria-hidden="true"
                className="block h-[3px] w-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 mt-1"
              />
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Every architecture is an engineering commitment to zero-downtime delivery, continuous observability, and infrastructure defined declaratively as code.
          </p>

          <div aria-hidden="true" className="flex items-center gap-3 pt-2">
            <div className="w-12 h-px bg-[var(--border-strong)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <div className="w-12 h-px bg-[var(--border-strong)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
