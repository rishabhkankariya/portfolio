"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const haloRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const halo = haloRef.current;
    if (!halo) return;

    const handleMove = (e: MouseEvent) => {
      halo.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.body.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.body.removeEventListener("mouseleave", handleLeave);
    };
  }, [visible]);

  return (
    <div
      ref={haloRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none z-40 -translate-x-1/2 -translate-y-1/2 hidden lg:block transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ willChange: "transform", transform: "translate3d(-400px, -400px, 0)" }}
    >
      <div className="w-72 h-72 rounded-full bg-radial from-blue-500/[0.06] via-cyan-500/[0.02] to-transparent dark:from-cyan-400/[0.07] dark:via-blue-500/[0.03] blur-xl" />
    </div>
  );
}
