import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "gold" | "pink" | "pearl";
}

export function Badge({ children, variant = "gold" }: BadgeProps) {
  const variants = {
    gold: "bg-[var(--gold)] text-[var(--charcoal)]",
    pink: "bg-[var(--pink-light)] text-[var(--pink-deep)]",
    pearl: "bg-[var(--pearl-dark)] text-[var(--charcoal)]",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-full ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
