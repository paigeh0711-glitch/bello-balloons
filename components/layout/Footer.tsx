"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);

const BalloonIcon = () => (
  <svg width="18" height="22" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="11" cy="11" rx="9" ry="11" fill="var(--gold)" />
    <path d="M11 22 Q9 25 11 28" stroke="var(--gold-dark)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

const PinterestIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const footerLinks = {
  Company: ["Services", "Gallery", "About", "Contact", "FAQ"],
  Services: ["Balloon Arches", "Organic Garlands", "Ceiling Installs", "Custom Prints", "Full Styling"],
};

export function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] text-[var(--pearl)]">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <BalloonIcon />
              <span className="text-2xl font-black tracking-tight text-[var(--gold)]">
                BELLO
              </span>
            </div>
            <p className="text-sm leading-relaxed opacity-60 mb-6">
              Luxury balloon decor & event styling for life's most magical moments.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <InstagramIcon />, label: "Instagram" },
                { icon: <PinterestIcon />, label: "Pinterest" },
                { icon: <FacebookIcon />, label: "Facebook" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-300"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-bold tracking-widest uppercase text-[var(--gold)] mb-5">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm opacity-50 hover:opacity-100 hover:text-[var(--gold)] transition-all duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-[var(--gold)] mb-5">
              Stay Inspired
            </h4>
            <p className="text-sm opacity-50 mb-4 leading-relaxed">
              Get event inspo, tips, and exclusive offers in your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-[var(--pearl)] placeholder:text-white/30 text-sm focus:outline-none focus:border-[var(--gold)] transition-colors"
              />
              <motion.button
                type="submit"
                className="w-full py-3 rounded-xl bg-[var(--gold)] text-[var(--charcoal)] text-sm font-bold tracking-wide hover:bg-[var(--gold-light)] transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-30 text-center">
            © {new Date().getFullYear()} Bello Balloons. All rights reserved.
          </p>
          <p className="text-xs opacity-30 flex items-center gap-1.5">
            Made with <Heart size={10} className="text-[var(--pink)]" fill="currentColor" /> in Melbourne
          </p>
        </div>
      </div>
    </footer>
  );
}
