"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 16C4 16 8 6 16 6C24 6 28 16 28 16" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="8" cy="14" r="4" fill="var(--gold)" opacity="0.8"/>
        <circle cx="16" cy="10" r="5" fill="var(--gold)"/>
        <circle cx="24" cy="14" r="4" fill="var(--gold)" opacity="0.8"/>
        <path d="M16 15 Q14 20 16 24" stroke="var(--gold-dark)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      </svg>
    ),
    title: "Balloon Arches & Frames",
    description:
      "Dramatic organic arches and geometric frames that create unforgettable entranceways and focal points for any event.",
    tag: "Most Popular",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="8" cy="10" r="5" fill="var(--pink)" opacity="0.9"/>
        <circle cx="16" cy="7" r="6" fill="var(--gold)"/>
        <circle cx="24" cy="10" r="5" fill="var(--pink-light)" opacity="0.9"/>
        <circle cx="12" cy="15" r="4" fill="var(--gold-light)"/>
        <circle cx="20" cy="15" r="4" fill="var(--pink)"/>
      </svg>
    ),
    title: "Organic Garlands",
    description:
      "Lush, textured balloon garlands in curated colour palettes — the perfect backdrop for photos and celebrations.",
    tag: "Signature",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="2" width="28" height="4" rx="2" fill="var(--charcoal)" opacity="0.2"/>
        <line x1="8" y1="6" x2="8" y2="14" stroke="var(--gold)" strokeWidth="1.5"/>
        <line x1="16" y1="6" x2="16" y2="10" stroke="var(--gold)" strokeWidth="1.5"/>
        <line x1="24" y1="6" x2="24" y2="16" stroke="var(--gold)" strokeWidth="1.5"/>
        <circle cx="8" cy="18" r="5" fill="var(--gold)" opacity="0.85"/>
        <circle cx="16" cy="14" r="5" fill="var(--pink)"/>
        <circle cx="24" cy="20" r="5" fill="var(--gold-light)"/>
      </svg>
    ),
    title: "Ceiling & Cloud Installs",
    description:
      "Transformative overhead installations — balloon clouds, starbursts, and canopies that turn any venue into a dreamscape.",
    tag: "Statement Piece",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="8" width="20" height="16" rx="3" fill="var(--pearl-dark)" stroke="var(--gold)" strokeWidth="2"/>
        <text x="16" y="20" textAnchor="middle" fill="var(--gold)" style={{fontSize:"10px", fontWeight:"bold"}}>HI!</text>
      </svg>
    ),
    title: "Custom Prints & Personalisation",
    description:
      "Bespoke printed balloons, foil numbers, and personalised elements that make every event one-of-a-kind.",
    tag: "Bespoke",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13" stroke="var(--gold)" strokeWidth="2" fill="none"/>
        <path d="M10 16 L14 20 L22 12" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Full Event Styling",
    description:
      "End-to-end event design — from concept to execution — covering decor, florals, linens, and every styling detail.",
    tag: "Premium",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="18" width="24" height="10" rx="3" fill="var(--gold)" opacity="0.3"/>
        <circle cx="10" cy="23" r="3" fill="var(--charcoal)" opacity="0.4"/>
        <circle cx="22" cy="23" r="3" fill="var(--charcoal)" opacity="0.4"/>
        <path d="M8 18 L12 8 L20 8 L24 18" stroke="var(--gold)" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="16" cy="12" r="4" fill="var(--gold)"/>
      </svg>
    ),
    title: "Delivery & Setup",
    description:
      "Professional on-site installation and pack-down by our expert team, so you can focus on enjoying your day.",
    tag: "Included",
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: "var(--pearl)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: "var(--gold)" }}
            >
              What We Do
            </span>
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold leading-tight mb-4"
            style={{ color: "var(--charcoal)" }}
          >
            Crafted for{" "}
            <span style={{ color: "var(--gold)" }}>Every</span>{" "}
            Occasion
          </h2>
          <p
            className="text-lg leading-relaxed max-w-xl mt-4 mb-16"
            style={{ color: "var(--charcoal)", opacity: 0.6 }}
          >
            From intimate gatherings to grand celebrations, we bring joy and luxury
            to every event we touch.
          </p>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group relative bg-white rounded-2xl p-8 cursor-none"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
            >
              {/* Gold border on hover */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[var(--gold)] transition-all duration-400 pointer-events-none"
                style={{ transition: "border-color 0.35s ease, box-shadow 0.35s ease" }}
              />
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  boxShadow: "0 16px 48px rgba(201,168,76,0.15)",
                  transition: "opacity 0.35s ease",
                }}
              />

              {/* Tag */}
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 rounded-xl" style={{ background: "var(--pearl)" }}>
                  {service.icon}
                </div>
                <span
                  className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full"
                  style={{
                    background: "var(--pearl-dark)",
                    color: "var(--gold-dark)",
                  }}
                >
                  {service.tag}
                </span>
              </div>

              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--charcoal)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--charcoal)", opacity: 0.6 }}
              >
                {service.description}
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-bold group-hover:text-[var(--gold)] transition-colors duration-300"
                style={{ color: "var(--charcoal)", opacity: 0.5 }}
              >
                Learn more{" "}
                <motion.span
                  animate={{ x: 0 }}
                  whileHover={{ x: 4 }}
                >
                  <ArrowRight size={14} />
                </motion.span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
