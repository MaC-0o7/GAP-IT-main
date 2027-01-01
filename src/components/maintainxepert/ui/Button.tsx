"use client";

import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function Button({ variant = "primary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  return <button {...props} className={twMerge(`btn btn-${variant} ${className}`)} />;
}
