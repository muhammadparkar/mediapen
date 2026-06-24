"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const COMPANY_LINKS = ["About Us", "Business Hours", "Return Policy", "Terms and Conditions", "Privacy Policy"];
const QUICK_LINKS = ["Services", "Copyright Notice", "Payment Methods", "Information"];
const SOCIAL = [
  { icon: "share", label: "Social" },
  { icon: "camera_alt", label: "Instagram" },
  { icon: "video_library", label: "YouTube" },
];

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.9!2d51.4755!3d25.2854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffa651df%3A0x64c1c1f6dc4b5dcf!2sMedia%20Pen%20Qatar!5e0!3m2!1sen!2sqa!4v1700000000000!5m2!1sen!2sqa";

export default function Footer() {
  return (
    <>
      {/* ── Location Section ── */}
      <section className="bg-white border-t border-black/8">
        <div className="max-w-[1280px] mx-auto px-6 py-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-[#8B0000]" />
                <span className="text-[#8B0000] text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
                  Find Us
                </span>
              </div>
              <h2 className="font-black text-[#1a1a1a] uppercase leading-none tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(28px, 4vw, 48px)" }}>
                OUR <span className="text-[#8B0000]">LOCATION</span>
              </h2>
            </div>

            {/* Address pill */}
            <div className="flex items-start gap-3 bg-[#FAFAFA] border border-black/8 px-5 py-4 max-w-xs">
              <span className="material-symbols-outlined text-[#8B0000] shrink-0 mt-0.5" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                location_on
              </span>
              <address className="not-italic text-[#555] text-xs leading-[1.8]" style={{ fontFamily: "var(--font-inter)" }}>
                PO Box 22618, Al Mamoura Plaza<br />
                Abu Hamour, Doha, Qatar
              </address>
            </div>
          </motion.div>

          {/* Map + info row */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid md:grid-cols-3 gap-4"
          >
            {/* Map iframe — takes 2/3 */}
            <div className="md:col-span-2 relative h-[420px] border border-black/8 overflow-hidden shadow-sm">
              <iframe
                src={MAP_EMBED}
                width="100%" height="100%"
                style={{ border: 0 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Media Pen Qatar Location"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Info panel — 1/3 */}
            <div className="flex flex-col gap-4">
              {/* Hours */}
              <div className="border border-black/8 bg-[#FAFAFA] p-6 flex-1 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-[#8B0000]" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>schedule</span>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]" style={{ fontFamily: "var(--font-montserrat)" }}>
                    Business Hours
                  </h3>
                </div>
                {[
                  { days: "Sun – Thu", hours: "8:00 AM – 6:00 PM" },
                  { days: "Saturday", hours: "9:00 AM – 2:00 PM" },
                  { days: "Friday", hours: "Closed" },
                ].map(({ days, hours }) => (
                  <div key={days} className="flex justify-between items-center py-2 border-b border-black/5 last:border-0">
                    <span className="text-[#555] text-xs" style={{ fontFamily: "var(--font-inter)" }}>{days}</span>
                    <span className={`text-xs font-semibold ${hours === "Closed" ? "text-[#8B0000]" : "text-[#1a1a1a]"}`} style={{ fontFamily: "var(--font-inter)" }}>
                      {hours}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <motion.a
                href="https://maps.google.com/?cid=7261369889672339407"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#8B0000] text-white text-[10px] font-bold uppercase tracking-[0.2em] py-4 hover:bg-[#FDBB28] hover:text-black transition-all duration-300 cursor-pointer shadow-sm"
                style={{ fontFamily: "var(--font-inter)" }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px", fontVariationSettings: "'FILL' 1" }}>open_in_new</span>
                Open in Google Maps
              </motion.a>

              {/* Phone quick-dial */}
              <a
                href="tel:+97440378755"
                className="flex items-center justify-center gap-2 border border-[#8B0000] text-[#8B0000] text-[10px] font-bold uppercase tracking-[0.2em] py-4 hover:bg-[#8B0000] hover:text-white transition-all duration-300 cursor-pointer"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px", fontVariationSettings: "'FILL' 1" }}>call</span>
                Call for Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer id="contact" className="bg-[#1a1a1a] pt-20 pb-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#8B0000]/60 to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 max-w-[1280px] mx-auto mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Image
              src="https://mediapenqatar.com/wp-content/uploads/2024/06/MEDIA-PEN-PNG-1.png"
              alt="Media Pen Qatar" width={130} height={44}
              className="object-contain h-10 w-auto"
            />
            <p className="text-white/50 text-sm leading-[1.9]" style={{ fontFamily: "var(--font-inter)" }}>
              Qatar&apos;s leading design, advertising, and production house — specialized in unique media tools aligned with global standards.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map(({ icon, label }) => (
                <motion.a key={icon} href="#" whileHover={{ y: -2 }}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-[#8B0000] hover:bg-[#8B0000]/10 transition-all duration-300 group cursor-pointer"
                  aria-label={label}>
                  <span className="material-symbols-outlined text-white/40 group-hover:text-[#C69E63] transition-colors" style={{ fontSize: "16px" }}>
                    {icon}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white mb-7 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ fontFamily: "var(--font-montserrat)" }}>
              Company
            </h3>
            <ul className="space-y-4">
              {COMPANY_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" className="text-white/40 text-xs hover:text-[#FDBB28] transition-colors duration-200 cursor-pointer flex items-center gap-2 group" style={{ fontFamily: "var(--font-inter)" }}>
                    <span className="w-0 group-hover:w-3 h-px bg-[#8B0000] transition-all duration-300 shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-7 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ fontFamily: "var(--font-montserrat)" }}>
              Quick Links
            </h3>
            <ul className="space-y-4">
              {QUICK_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" className="text-white/40 text-xs hover:text-[#FDBB28] transition-colors duration-200 cursor-pointer flex items-center gap-2 group" style={{ fontFamily: "var(--font-inter)" }}>
                    <span className="w-0 group-hover:w-3 h-px bg-[#8B0000] transition-all duration-300 shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-7 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ fontFamily: "var(--font-montserrat)" }}>
              Contact Info
            </h3>
            <ul className="space-y-5">
              <li className="flex gap-3 items-start">
                <div className="w-7 h-7 bg-[#8B0000]/20 border border-[#8B0000]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[#8B0000]" style={{ fontSize: "14px", fontVariationSettings: "'FILL' 1" }}>call</span>
                </div>
                <div className="text-white/50 text-xs leading-[1.9]" style={{ fontFamily: "var(--font-inter)" }}>
                  <a href="tel:+97440378755" className="hover:text-[#FDBB28] transition-colors block">+974 40378755</a>
                  <a href="tel:+97430946800" className="hover:text-[#FDBB28] transition-colors block">+974 30946800</a>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-7 h-7 bg-[#8B0000]/20 border border-[#8B0000]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[#8B0000]" style={{ fontSize: "14px", fontVariationSettings: "'FILL' 1" }}>mail</span>
                </div>
                <a href="mailto:info@mediapenqatar.com" className="text-white/50 text-xs hover:text-[#FDBB28] transition-colors break-all leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  info@mediapenqatar.com
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-7 h-7 bg-[#8B0000]/20 border border-[#8B0000]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[#8B0000]" style={{ fontSize: "14px", fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
                <address className="not-italic text-white/50 text-xs leading-[1.9]" style={{ fontFamily: "var(--font-inter)" }}>
                  PO Box 22618, Al Mamoura Plaza<br />Abu Hamour, Doha, Qatar
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="px-6 max-w-[1280px] mx-auto pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-[10px] uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-inter)" }}>
            &copy; {new Date().getFullYear()} Media Pen Qatar. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a key={l} href="#" className="text-white/25 text-[10px] uppercase tracking-[0.15em] hover:text-white/50 transition-colors cursor-pointer" style={{ fontFamily: "var(--font-inter)" }}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Floating call button */}
      <motion.a
        href="tel:97430946800"
        className="fixed bottom-8 right-8 bg-[#8B0000] text-white p-4 flex items-center gap-0 overflow-hidden group shadow-xl z-50 cursor-pointer"
        aria-label="Call Now"
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>call</span>
        <span className="max-w-0 group-hover:max-w-[120px] overflow-hidden transition-all duration-500 text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap group-hover:ml-2" style={{ fontFamily: "var(--font-inter)" }}>
          Call Now
        </span>
      </motion.a>
    </>
  );
}
