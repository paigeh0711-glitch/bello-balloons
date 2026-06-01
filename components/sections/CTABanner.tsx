"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { FloatingBalloon } from "@/components/animations/FloatingBalloon";

const bannerBalloons = [
  { x: "3%",  delay: 0,   size: 44, color: "rgba(26,26,26,0.2)",  duration: 7 },
  { x: "12%", delay: 2,   size: 32, color: "rgba(26,26,26,0.15)", duration: 6 },
  { x: "80%", delay: 1,   size: 40, color: "rgba(26,26,26,0.2)",  duration: 8 },
  { x: "90%", delay: 3,   size: 28, color: "rgba(26,26,26,0.12)", duration: 6.5 },
];

export function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* Main CTA Banner */}
      <section
        ref={ref}
        id="contact"
        className="relative overflow-hidden py-28 md:py-36"
        style={{ background: "var(--gold)" }}
      >
        {/* Floating dark balloons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {bannerBalloons.map((b, i) => (
            <FloatingBalloon key={i} {...b} />
          ))}
        </div>

        {/* Big background text */}
        <div
          className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
          style={{ opacity: 0.06 }}
        >
          <span
            className="font-black uppercase tracking-tight whitespace-nowrap"
            style={{
              fontSize: "clamp(80px, 15vw, 220px)",
              color: "var(--charcoal)",
            }}
          >
            BELLO
          </span>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="text-xs font-bold tracking-widest uppercase mb-6"
              style={{ color: "rgba(26,26,26,0.6)" }}
            >
              Let's Create Together
            </p>

            <h2
              className="font-black leading-tight mb-8 tracking-tight"
              style={{
                fontSize: "clamp(36px, 7vw, 100px)",
                color: "var(--charcoal)",
              }}
            >
              Your dream event
              <br />
              is one call away.
            </h2>

            <p
              className="text-lg leading-relaxed max-w-lg mx-auto mb-12"
              style={{ color: "var(--charcoal)", opacity: 0.65 }}
            >
              Whether you have a clear vision or just a feeling, we're here to
              bring it to life. Get in touch today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="mailto:hello@belloballoons.com.au"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-sm tracking-wide"
                style={{
                  background: "var(--charcoal)",
                  color: "var(--pearl)",
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Create Together <ArrowRight size={16} />
              </motion.a>

              <motion.a
                href="tel:+61412345678"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold text-sm tracking-wide border-2"
                style={{
                  borderColor: "var(--charcoal)",
                  color: "var(--charcoal)",
                  background: "transparent",
                }}
                whileHover={{
                  scale: 1.05,
                  y: -2,
                  background: "rgba(26,26,26,0.08)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Call Us Today
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact form strip */}
      <section className="py-20" style={{ background: "var(--charcoal)" }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3
            className="text-2xl font-bold mb-2"
            style={{ color: "var(--pearl)" }}
          >
            Quick Enquiry
          </h3>
          <p
            className="text-sm mb-8"
            style={{ color: "var(--pearl)", opacity: 0.5 }}
          >
            Fill in the form and we'll get back to you within 24 hours.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="px-5 py-3.5 rounded-xl text-sm border border-white/10 bg-white/8 text-[var(--pearl)] placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] transition-colors"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <input
              type="email"
              placeholder="Email Address"
              className="px-5 py-3.5 rounded-xl text-sm border border-white/10 bg-white/8 text-[var(--pearl)] placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] transition-colors"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <input
              type="text"
              placeholder="Event Type"
              className="px-5 py-3.5 rounded-xl text-sm border border-white/10 text-[var(--pearl)] placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] transition-colors"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <input
              type="text"
              placeholder="Event Date"
              className="px-5 py-3.5 rounded-xl text-sm border border-white/10 text-[var(--pearl)] placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] transition-colors"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <textarea
              placeholder="Tell us about your vision..."
              rows={4}
              className="sm:col-span-2 px-5 py-3.5 rounded-xl text-sm border border-white/10 text-[var(--pearl)] placeholder:text-white/30 focus:outline-none focus:border-[var(--gold)] transition-colors resize-none"
              style={{ background: "rgba(255,255,255,0.06)" }}
            />
            <motion.button
              type="submit"
              className="sm:col-span-2 py-4 rounded-xl font-bold text-sm tracking-wide"
              style={{
                background: "var(--gold)",
                color: "var(--charcoal)",
              }}
              whileHover={{ scale: 1.02, background: "var(--gold-light)" }}
              whileTap={{ scale: 0.98 }}
            >
              Send My Enquiry ✨
            </motion.button>
          </form>
        </div>
      </section>
    </>
  );
}
