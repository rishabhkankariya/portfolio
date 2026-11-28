"use client";

import React from "react";

export function SquiggleUnderline({ className = "", color = "#3B82F6" }: { className?: string; color?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-[3px] w-full rounded-full ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}

export function RotatingStar({
  size = 24,
  color = "#3B82F6",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block rounded-full opacity-40 ${className}`}
      style={{ width: size / 3, height: size / 3, backgroundColor: color }}
    />
  );
}

export function AsteriskBadge({
  text,
  className = "",
}: {
  text: string;
  color?: string;
  textColor?: string;
  rotate?: string;
  className?: string;
}) {
  return (
    <span className={`tech-badge text-blue-600 dark:text-cyan-400 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      <span>{text}</span>
    </span>
  );
}

export function DashedConnector({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-px border-t border-[var(--border-color)] ${className}`} />
  );
}
