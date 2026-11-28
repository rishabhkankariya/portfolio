"use client";

import React from "react";
import { Button } from "./ui/Button";

export interface CandyButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "pink" | "yellow" | "mint" | "outline";
  className?: string;
  icon?: React.ReactNode;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function CandyButton({
  variant = "primary",
  ...props
}: CandyButtonProps) {
  const mappedVariant =
    variant === "secondary" || variant === "outline" ? variant : "primary";

  return <Button variant={mappedVariant} {...props} />;
}
