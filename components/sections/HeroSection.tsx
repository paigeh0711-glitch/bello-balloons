"use client";

import { motion, type Variants } from "framer-motion";
import { FloatingBalloon } from "@/components/animations/FloatingBalloon";
import { ArrowRight } from "lucide-react";

const balloons = [
  { x: "5%",  delay: 0,   size: 56, color: "var(--gold)",       duration: 8  },
  { x: "15%", delay: 2.5, size: 36, color: "var(--pink)",       duration: 7  },
  { x: "28%", delay: 1,   size: 64, color: "var(--gold-light)", duration: 9  },
  { x: "42%", delay: 3.5, size: 44, color: "var(--pink-light)", duration: 7.5},
  { x: "58%", delay: 0.8, size: 52, color: "var(--gold)",       duration: 8.5},
  { x: "70%", delay: 2,   size: 38, color: "var(--pink)",       duration: 6.5},
  { x: "80%", delay: 4,   size: 60, color: "var(--gold-light)", duration: 9  },
  { x: "90%", delay: 1.5, size: 42, color: "var(--pearl-dark)", duration: 7  },
];

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 60, skewY: 4 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.75, delay: 0.3 + i * 0.15, ease: "easeOut" as const },
  }),
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24"
      style={{ background: "var(--pearl)" }}
    >
      {/* Background Est. number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none leading-none"
        style={{
          fontSize: "clamp(120px, 22vw, 320px)",
          fontWeight: 900,
          color: "var(--pearl-dark)",
          opacity: 0.55,
          letterSpacing: "-0.04em",
          whiteSpace: "nowrap",
        }}
      >
        Est. 2018
      </div>

      {/* Floating balloons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {balloons.map((b, i) => (
          <FloatingBalloon key={i} {...b} />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 mb-8"
        >
          <div
            className="w-10 h-px"
            style={{ background: "var(--gold)" }}
          />
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: "var(--gold)" }}
          >
            Melbourne's Premier Balloon Studio
          </span>
        </motion.div>

        {/* Hero headline */}
        <div className="overflow-hidden">
          <motion.h1
            className="leading-[0.88] tracking-tight uppercase"
            style={{
              fontWeight: 900,
              fontSize: "clamp(72px, 13vw, 180px)",
              color: "var(--charcoal)",
            }}
          >
            <motion.div custom={0} variants={wordVariants} initial="hidden" animate="visible" className="block">
              EVERY
            </motion.div>
            <motion.div
              custom={1}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="block"
              style={{
                WebkitTextStroke: "3px var(--charcoal)",
                color: "transparent",
              }}
            >
              MOMENT
            </motion.div>
          </motion.h1>
        </div>

        {/* CELEBRATED — gold stroke outline */}
        <motion.div
          custom={2}
          variants={wordVariants}
          initial="hidden"
          animate="visible"
          style={{
            fontSize: "clamp(36px, 6.5vw, 92px)",
            fontWeight: 900,
            WebkitTextStroke: "2px var(--gold)",
            color: "transparent",
            letterSpacing: "0.08em",
            lineHeight: 1,
          }}
          className="mt-3 mb-8 uppercase tracking-widest"
        >
          CELEBRATED
        </motion.div>

        {/* Subtext + CTAs */}
        <div className="flex flex-col md:flex-row md:items-end gap-10 mt-6">
          <div className="max-w-md">
            <motion.p
              className="text-lg leading-relaxed mb-8"
              style={{ color: "var(--charcoal)", opacity: 0.65 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 0.65, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              Luxury balloon decor & event styling for life's most magical moments.
              From intimate birthdays to grand galas.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
            >
              <motion.a
                href="#gallery"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm tracking-wide"
                style={{
                  background: "var(--gold)",
                  color: "var(--charcoal)",
                  boxShadow: "0 8px 32px rgba(201,168,76,0.4)",
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Our Work <ArrowRight size={16} />
              </motion.a>

              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm tracking-wide border-2"
                style={{
                  borderColor: "var(--charcoal)",
                  color: "var(--charcoal)",
                  background: "transparent",
                }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  background: "var(--charcoal)",
                  color: "var(--pearl)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                Book a Consultation
              </motion.a>
            </motion.div>
          </div>

          {/* Decorative stat block */}
          <motion.div
            className="md:ml-auto flex gap-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            {[
              { num: "500+", label: "Events Styled" },
              { num: "8", label: "Years Experience" },
              { num: "100%", label: "Client Love" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl md:text-4xl"
                  style={{ fontWeight: 900, color: "var(--gold)" }}
                >
                  {stat.num}
                </div>
                <div
                  className="text-xs font-bold tracking-widest uppercase mt-1"
                  style={{ color: "var(--charcoal)", opacity: 0.5 }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <motion.div
          className="w-px h-14"
          style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }}
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{ color: "var(--gold)" }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
