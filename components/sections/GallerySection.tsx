"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const galleryItems = [
  {
    id: 1,
    title: "Golden Hour Gala",
    category: "Event Styling",
    size: "large",
    gradient: "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 40%, #8B6914 100%)",
  },
  {
    id: 2,
    title: "Blush & Bloom Baby Shower",
    category: "Organic Garland",
    size: "medium",
    gradient: "linear-gradient(135deg, #F5D0E3 0%, #E8A0BF 50%, #C0607A 100%)",
  },
  {
    id: 3,
    title: "Midnight Arch Installation",
    category: "Balloon Arch",
    size: "medium",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #C9A84C 50%, #E8D5A3 100%)",
  },
  {
    id: 4,
    title: "Cloud Nine Wedding",
    category: "Ceiling Install",
    size: "small",
    gradient: "linear-gradient(135deg, #FAF8F5 0%, #E8D5A3 50%, #C9A84C 100%)",
  },
  {
    id: 5,
    title: "Sweet 16 Dreamscape",
    category: "Full Styling",
    size: "small",
    gradient: "linear-gradient(135deg, #E8A0BF 0%, #F5D0E3 40%, #C9A84C 100%)",
  },
];

export function GallerySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: "var(--pearl-dark)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-px" style={{ background: "var(--gold)" }} />
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: "var(--gold)" }}
                >
                  Our Work
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl font-bold leading-tight"
                style={{ color: "var(--charcoal)" }}
              >
                Featured{" "}
                <span
                  style={{
                    WebkitTextStroke: "2px var(--charcoal)",
                    color: "transparent",
                  }}
                >
                  Gallery
                </span>
              </h2>
            </div>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-wide pb-1 border-b-2 self-start md:self-auto"
              style={{
                borderColor: "var(--gold)",
                color: "var(--charcoal)",
              }}
              whileHover={{ gap: "10px" }}
            >
              View Full Gallery <ArrowRight size={16} />
            </motion.a>
          </div>
        </ScrollReveal>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px] lg:auto-rows-[220px]">
          {galleryItems.map((item, i) => {
            const spanClass =
              item.size === "large"
                ? "col-span-2 row-span-2"
                : item.size === "medium"
                ? "col-span-1 row-span-2"
                : "col-span-1 row-span-1";

            return (
              <motion.div
                key={item.id}
                className={`${spanClass} relative rounded-2xl overflow-hidden cursor-none group`}
                style={{ background: item.gradient }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.65,
                  delay: 0.1 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Balloon decoration inside card */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 select-none">
                  <svg
                    width={item.size === "large" ? 120 : 80}
                    height={item.size === "large" ? 156 : 104}
                    viewBox="0 0 40 52"
                    fill="none"
                  >
                    <ellipse cx="20" cy="19" rx="17" ry="19" fill="white" />
                    <ellipse cx="13" cy="12" rx="4" ry="5.5" fill="white" opacity="0.5" />
                    <path d="M20 38 Q17 43 20 48" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                  </svg>
                </div>

                {/* Overlay on hover */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-5 md:p-6"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(26,26,26,0.85) 0%, transparent 60%)",
                    opacity: 0,
                  }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: "var(--gold)" }}
                  >
                    {item.category}
                  </span>
                  <p className="text-white font-bold text-lg leading-tight">
                    {item.title}
                  </p>
                </motion.div>

                {/* Category badge (always visible) */}
                <div className="absolute top-4 left-4">
                  <span
                    className="text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full"
                    style={{
                      background: "rgba(250,248,245,0.9)",
                      color: "var(--charcoal)",
                    }}
                  >
                    {item.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.3}>
          <div className="text-center mt-14">
            <motion.a
              href="#"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-sm tracking-wide border-2"
              style={{
                borderColor: "var(--charcoal)",
                color: "var(--charcoal)",
              }}
              whileHover={{
                background: "var(--charcoal)",
                color: "var(--pearl)",
                scale: 1.04,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              View Full Gallery <ArrowRight size={16} />
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
