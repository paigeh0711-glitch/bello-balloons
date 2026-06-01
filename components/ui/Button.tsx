"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "gold" | "ghost" | "charcoal";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = "gold",
  size = "md",
  onClick,
  href,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-bold tracking-wide rounded-full transition-all duration-300 cursor-none select-none";

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const variants = {
    gold: "bg-[var(--gold)] text-[var(--charcoal)] hover:bg-[var(--gold-dark)] hover:text-white shadow-[0_4px_24px_rgba(201,168,76,0.35)] hover:shadow-[0_8px_32px_rgba(201,168,76,0.5)]",
    ghost:
      "border-2 border-[var(--charcoal)] text-[var(--charcoal)] bg-transparent hover:bg-[var(--charcoal)] hover:text-[var(--pearl)]",
    charcoal:
      "bg-[var(--charcoal)] text-[var(--pearl)] hover:bg-[var(--gold)] hover:text-[var(--charcoal)]",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={cls}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={cls}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
