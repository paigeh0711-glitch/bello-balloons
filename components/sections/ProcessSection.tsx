"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Consult",
    description:
      "We start with a relaxed conversation about your vision, theme, venue, and budget. No idea is too bold.",
    icon: "💬",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our team crafts a personalised mood board and quote. You'll see exactly how your event will look.",
    icon: "🎨",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our balloon artists hand-craft every element in our studio with premium, latex-free materials.",
    icon: "✨",
  },
  {
    number: "04",
    title: "Celebrate",
    description:
      "We arrive, set up flawlessly, and disappear — leaving you free to soak in every magical moment.",
    icon: "🎉",
  },
];

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: "var(--pearl)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: "var(--gold)" }}
              >
                How It Works
              </span>
              <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold leading-tight"
              style={{ color: "var(--charcoal)" }}
            >
              From Dream to{" "}
              <span style={{ color: "var(--gold)" }}>Reality</span>
            </h2>
            <p
              className="text-lg leading-relaxed max-w-xl mx-auto mt-5"
              style={{ color: "var(--charcoal)", opacity: 0.6 }}
            >
              Our seamless four-step process ensures every event is executed with
              precision, creativity, and joy.
            </p>
          </div>
        </ScrollReveal>

        {/* Steps — horizontal desktop, vertical mobile */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-[72px] left-[12.5%] right-[12.5%] h-px">
            <motion.div
              className="h-full"
              style={{
                borderTop: "2px dashed var(--gold-light)",
              }}
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex flex-col items-center text-center relative"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.65,
                  delay: 0.2 + i * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Mobile connector */}
                {i < steps.length - 1 && (
                  <div
                    className="lg:hidden w-px h-12 mt-6 mb-0"
                    style={{ borderLeft: "2px dashed var(--gold-light)" }}
                  />
                )}

                {/* Number circle */}
                <div className="relative mb-6">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center relative z-10 border-2"
                    style={{
                      borderColor: "var(--gold)",
                      background: "var(--pearl)",
                    }}
                  >
                    <span
                      className="text-3xl font-black"
                      style={{
                        WebkitTextStroke: "1px var(--gold)",
                        color: "transparent",
                        lineHeight: 1,
                      }}
                    >
                      {step.number}
                    </span>
                  </div>
                  {/* Glow */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--gold)", opacity: 0 }}
                    whileHover={{ opacity: 0.12, scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Icon */}
                <div className="text-3xl mb-4">{step.icon}</div>

                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "var(--charcoal)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-xs"
                  style={{ color: "var(--charcoal)", opacity: 0.6 }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
