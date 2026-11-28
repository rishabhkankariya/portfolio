"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: React.ReactNode;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  external = false,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const variantStyles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white border border-blue-700/60 dark:border-blue-400/30 shadow-[0_1px_2px_rgba(37,99,235,0.3),0_8px_20px_-6px_rgba(37,99,235,0.45)]",
    secondary:
      "bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] text-[var(--text-color)] border border-[var(--border-strong)] shadow-xs",
    outline:
      "bg-transparent hover:bg-[var(--bg-secondary)] text-[var(--text-color)] border border-[var(--border-strong)]",
    ghost:
      "bg-transparent hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-color)] border border-transparent",
  }[variant];

  const sizeStyles = {
    sm: "px-3.5 py-2 text-xs gap-2 rounded-lg",
    md: "px-5 py-2.5 text-sm gap-2.5 rounded-xl",
    lg: "px-6 py-3 text-sm gap-3 rounded-xl",
  }[size];

  const classes = cn(
    "inline-flex items-center justify-center font-semibold tracking-tight cursor-pointer select-none transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
    variantStyles,
    sizeStyles,
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {icon && <span className="inline-flex items-center justify-center shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
