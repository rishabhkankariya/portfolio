"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

interface CinematicZoomSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  isFirst?: boolean;
  isLast?: boolean;
}

export default function CinematicZoomSection({
  children,
  id,
  className = "",
  isFirst = false,
  isLast = false,
}: CinematicZoomSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isFirst
      ? ["start start", "end start"]
      : isLast
      ? ["start end", "end end"]
      : ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 32,
    restDelta: 0.001,
  });

  const scale = useTransform(
    smoothProgress,
    isFirst ? [0, 0.75, 1] : isLast ? [0, 0.3, 1] : [0, 0.18, 0.85, 1],
    isFirst ? [1, 1, 1.02] : isLast ? [0.97, 1, 1] : [0.97, 1, 1, 1.02]
  );

  const opacity = useTransform(
    smoothProgress,
    isFirst ? [0, 0.7, 1] : isLast ? [0, 0.2, 1] : [0, 0.15, 0.86, 1],
    isFirst ? [1, 1, 0.15] : isLast ? [0.25, 1, 1] : [0.25, 1, 1, 0.15]
  );

  const y = useTransform(
    smoothProgress,
    isFirst ? [0, 1] : isLast ? [0, 1] : [0, 0.18, 0.85, 1],
    isFirst ? ["0px", "-24px"] : isLast ? ["24px", "0px"] : ["28px", "0px", "0px", "-24px"]
  );

  return (
    <div ref={containerRef} id={id} className={`relative w-full ${className}`}>
      <motion.div
        style={
          shouldReduceMotion
            ? {}
            : {
                scale,
                opacity,
                y,
                transformOrigin: "center center",
              }
        }
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
