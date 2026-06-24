"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const PILLARS = [
  { icon: "lightbulb", label: "Creative Vision" },
  { icon: "precision_manufacturing", label: "Precision Craft" },
  { icon: "public", label: "Global Standards" },
  { icon: "handshake", label: "Client Focus" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-[140px] overflow-hidden bg-white"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 80% 50%, rgba(139,0,0,0.04) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 px-6 max-w-[1280px] mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left — visual */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-1 h-[540px]"
        >
          {/* Large card */}
          <div
            className="absolute top-0 right-0 w-[82%] h-[80%] overflow-hidden shadow-xl z-10"
            style={{ background: "linear-gradient(135deg, #f5f0f0 0%, #fafafa 60%, #f0f0f5 100%)" }}
          >
            <motion.div
              className="absolute"
              animate={{ x: ["-10%", "110%", "60%", "-10%"], y: ["20%", "60%", "10%", "20%"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: "180px", height: "180px", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(139,0,0,0.12) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            <div className="w-full h-full flex flex-col items-center justify-center gap-5 relative z-10">
              <span className="material-symbols-outlined text-[#8B0000]"
                style={{ fontSize: "72px", fontVariationSettings: "'FILL' 1", opacity: 0.7 }}>
                video_camera_front
              </span>
              <div className="text-center space-y-1">
                <p className="text-[#333] text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
                  Production Suite
                </p>
                <div className="h-px w-12 mx-auto bg-[#8B0000]" />
              </div>
            </div>
          </div>

          {/* Small card */}
          <div
            className="absolute bottom-0 left-0 w-[58%] h-[58%] border border-black/8 overflow-hidden z-20 shadow-md"
            style={{ background: "linear-gradient(135deg, #f8f6ff 0%, #fff8f0 100%)" }}
          >
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 relative z-10">
              <span className="material-symbols-outlined text-[#C69E63]"
                style={{ fontSize: "52px", fontVariationSettings: "'FILL' 1", opacity: 0.85 }}>
                camera_alt
              </span>
              <p className="text-[#555] text-[10px] uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
                Creative Studio
              </p>
            </div>
          </div>

          {/* Year badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute bottom-[54%] right-[-20px] z-30 bg-[#8B0000] px-4 py-3 text-center shadow-lg"
          >
            <p className="text-white text-2xl font-black" style={{ fontFamily: "var(--font-montserrat)" }}>15+</p>
            <p className="text-white/70 text-[9px] uppercase tracking-widest" style={{ fontFamily: "var(--font-inter)" }}>Years</p>
          </motion.div>

          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-[#8B0000]/30 z-0" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-[#FDBB28]/40 z-0" />
        </motion.div>

        {/* Right — text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 space-y-10"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-10 bg-[#8B0000]" />
            <span className="text-[#8B0000] text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
              Who We Are
            </span>
          </div>

          <h2 className="font-black text-[#1a1a1a] uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 56px)" }}>
            QATAR&apos;S PREMIER{" "}
            <span className="text-[#8B0000]">MEDIA HOUSE</span>
          </h2>

          <p className="text-[#555] text-base leading-[1.9]">
            Media Pen established and emerging as local leading design, advertisement
            and production house in Qatar — specialized with unique and latest media
            tools, aligned with global standards at all levels and sectors.
          </p>

          <p className="text-[#555] text-base leading-[1.9]">
            We offer specialized marketing ideas and communications concepts designed
            to enhance our clients&apos; brand potential and position the business for
            long-term success.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {PILLARS.map(({ icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-3 group"
              >
                <div className="w-8 h-8 bg-[#8B0000]/8 flex items-center justify-center shrink-0 border border-[#8B0000]/15 group-hover:bg-[#8B0000]/15 transition-colors duration-300">
                  <span className="material-symbols-outlined text-[#8B0000]"
                    style={{ fontSize: "16px", fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                </div>
                <span className="text-[#444] text-xs uppercase tracking-wider" style={{ fontFamily: "var(--font-inter)" }}>
                  {label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-3 text-[#8B0000] text-[10px] font-bold uppercase tracking-[0.25em] cursor-pointer group"
            style={{ fontFamily: "var(--font-inter)" }}
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Get in Touch
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform duration-200" style={{ fontSize: "16px" }}>
              arrow_forward
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
