"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const BalloonIcon = () => (
  <svg width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="11" cy="11" rx="9" ry="11" fill="var(--gold)" />
    <path d="M11 22 Q9 25 11 28" stroke="var(--gold-dark)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <ellipse cx="7.5" cy="7.5" rx="2.5" ry="3" fill="rgba(255,255,255,0.3)" />
  </svg>
);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${scrolled ? "glass-nav py-3" : "py-5 bg-transparent"}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <motion.span
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <BalloonIcon />
            </motion.span>
            <span
              className="text-2xl tracking-tight"
              style={{ fontWeight: 900, color: "var(--charcoal)" }}
            >
              BELLO
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-bold tracking-widest uppercase text-[var(--charcoal)] opacity-70 hover:opacity-100 hover:text-[var(--gold)] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wide rounded-full border-2 border-[var(--gold)] text-[var(--charcoal)] bg-transparent hover:bg-[var(--gold)] transition-all duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Get a Quote
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[var(--charcoal)]"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[2000] flex flex-col"
            style={{ background: "var(--charcoal)" }}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex justify-between items-center p-6">
              <span
                className="text-2xl text-[var(--gold)]"
                style={{ fontWeight: 900 }}
              >
                BELLO
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-[var(--pearl)] p-2"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex flex-col items-start px-8 pt-12 gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-5xl font-black uppercase text-[var(--pearl)] hover:text-[var(--gold)] transition-colors"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex items-center px-8 py-4 rounded-full bg-[var(--gold)] text-[var(--charcoal)] font-bold text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
              >
                Get a Quote
              </motion.a>
            </div>

            <div className="absolute bottom-10 left-8 text-[var(--pearl)] opacity-30 text-sm font-bold tracking-widest">
              BALLOON DECOR · EVENT STYLING
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
