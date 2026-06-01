"use client";

import { motion } from "framer-motion";

interface FloatingBalloonProps {
  x: string;
  delay?: number;
  size?: number;
  color?: string;
  duration?: number;
}

export function FloatingBalloon({
  x,
  delay = 0,
  size = 48,
  color = "var(--gold)",
  duration = 6,
}: FloatingBalloonProps) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: x, bottom: "-80px" }}
      animate={{
        y: [0, -120, -240, -380, -520],
        x: [0, 12, -8, 16, -6],
        rotate: [0, 8, -6, 10, -4],
        opacity: [0, 0.9, 0.95, 0.7, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: delay + 1,
        ease: "easeInOut",
      }}
    >
      <svg
        width={size}
        height={size * 1.3}
        viewBox="0 0 40 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="20" cy="19" rx="17" ry="19" fill={color} opacity="0.85" />
        <ellipse cx="13" cy="12" rx="4" ry="5.5" fill="rgba(255,255,255,0.28)" />
        <path
          d="M20 38 Q17 43 20 48"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </svg>
    </motion.div>
  );
}
