"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Star } from "lucide-react";

const testimonials = [
  {
    initials: "SL",
    name: "Sophie Laurent",
    event: "Wedding Reception",
    quote:
      "Bello completely transformed our venue. The organic balloon arch was breathtaking — every single guest commented on it. Worth every cent and more. Truly magical.",
    rating: 5,
    color: "var(--pink)",
  },
  {
    initials: "MR",
    name: "Marcus Reid",
    event: "Corporate Launch Event",
    quote:
      "Professional, creative, and completely stress-free. They understood our brand brief perfectly and delivered a ceiling installation that made our photos look like they were from a magazine spread.",
    rating: 5,
    color: "var(--gold)",
  },
  {
    initials: "JW",
    name: "Jasmine Wu",
    event: "Baby Shower",
    quote:
      "I've worked with balloon companies before but nothing compares to Bello. The attention to detail, the colour matching, the freshness of the balloons — absolutely 10/10.",
    rating: 5,
    color: "var(--pink-light)",
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: "var(--pearl-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: "var(--gold)" }}
              >
                Kind Words
              </span>
              <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ color: "var(--charcoal)" }}
            >
              Loved by Clients
            </h2>
          </div>
        </ScrollReveal>

        <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-x-visible snap-x snap-mandatory">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="min-w-[300px] md:min-w-0 snap-start bg-white rounded-2xl p-8 flex flex-col cursor-none"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.1 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(201,168,76,0.14)" }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    fill="var(--gold)"
                    stroke="none"
                    className="text-[var(--gold)]"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="text-base leading-relaxed flex-1 mb-8"
                style={{ color: "var(--charcoal)", opacity: 0.75 }}
              >
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black"
                  style={{
                    background: t.color,
                    color: "var(--charcoal)",
                    opacity: 0.9,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "var(--charcoal)" }}>
                    {t.name}
                  </p>
                  <p
                    className="text-xs tracking-wide"
                    style={{ color: "var(--gold)" }}
                  >
                    {t.event}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <ScrollReveal delay={0.4}>
          <div className="flex flex-wrap justify-center gap-8 mt-16">
            {[
              { num: "500+", label: "Events Delivered" },
              { num: "★ 4.9", label: "Google Rating" },
              { num: "8", label: "Years in Business" },
              { num: "100%", label: "Satisfaction Rate" },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <div
                  className="text-2xl font-black"
                  style={{ color: "var(--gold)" }}
                >
                  {badge.num}
                </div>
                <div
                  className="text-xs font-bold tracking-widest uppercase mt-1"
                  style={{ color: "var(--charcoal)", opacity: 0.5 }}
                >
                  {badge.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
