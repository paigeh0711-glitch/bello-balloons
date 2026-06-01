"use client";

import { motion } from "framer-motion";

export function MobileBookNow() {
  return (
    <motion.a
      href="#contact"
      className="md:hidden fixed bottom-6 right-6 z-[500] flex items-center gap-2 px-5 py-3.5 rounded-full font-bold text-sm shadow-[0_8px_32px_rgba(201,168,76,0.45)]"
      style={{
        background: "var(--gold)",
        color: "var(--charcoal)",
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      ✨ Book Now
    </motion.a>
  );
}
