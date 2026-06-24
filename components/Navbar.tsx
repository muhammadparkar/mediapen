"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="sticky top-0 w-full z-50 bg-white border-b border-black/8 shadow-sm"
    >
      {/* Thin crimson top accent */}
      <div className="h-[2px] w-full bg-[#8B0000]" />

      <div className="flex justify-between items-center px-6 max-w-[1280px] mx-auto h-[64px]">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav("#home"); }}
          className="flex items-center cursor-pointer group"
        >
          <Image
            src="https://mediapenqatar.com/wp-content/uploads/2024/06/MEDIA-PEN-PNG-1.png"
            alt="Media Pen Qatar"
            width={140}
            height={48}
            className="object-contain h-10 w-auto transition-all duration-300"
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-10 items-center">
          {NAV_LINKS.map(({ label, href }, i) => (
            <button
              key={href}
              onClick={() => handleNav(href)}
              className={`relative text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer pb-px group ${
                i === 0
                  ? "text-[#8B0000]"
                  : "text-[#555] hover:text-[#1a1a1a]"
              }`}
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {label}
              <span
                className={`absolute bottom-0 left-0 h-px transition-all duration-300 ${
                  i === 0
                    ? "w-full bg-[#8B0000]"
                    : "w-0 group-hover:w-full bg-[#8B0000]"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-4">
          <motion.a
            href="tel:97430946800"
            className="hidden sm:flex items-center gap-2 bg-[#8B0000] text-white px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] hover:bg-[#FDBB28] hover:text-black transition-all duration-300 cursor-pointer"
            style={{ fontFamily: "var(--font-inter)" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "13px" }}>call</span>
            Call Now
          </motion.a>

          <button
            className="md:hidden text-[#333] hover:text-[#8B0000] cursor-pointer p-1 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white border-t border-black/8"
          >
            <nav className="flex flex-col px-6 py-5 gap-0">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.button
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(href)}
                  className="text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[#555] hover:text-[#8B0000] transition-colors duration-200 py-4 border-b border-black/5 cursor-pointer"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {label}
                </motion.button>
              ))}
              <a
                href="tel:97430946800"
                className="mt-5 bg-[#8B0000] text-white text-center px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Call Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
