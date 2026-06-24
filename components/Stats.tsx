"use client";

import { motion } from "framer-motion";
import StatCard from "@/components/ui/stat-card";

const STATS = [
  { display: "100+", label: "Expert Mentors" },
  { display: "1k+", label: "Happy Clients" },
  { display: "50", label: "Award Winning" },
  { display: "5k+", label: "Total Projects" },
];

export default function Stats() {
  return (
    <section className="relative py-[140px] overflow-hidden bg-[#8B0000]">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 px-6 max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-16 space-y-5"
        >
          <div className="flex items-center gap-4">
            <div className="h-px w-10 bg-[#FDBB28]" />
            <span className="text-[#FDBB28]/80 text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
              By the Numbers
            </span>
          </div>

          <h2 className="font-black text-white uppercase leading-[0.9] tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(36px, 5vw, 64px)" }}>
            TAKING THE PROPER ACTIONS{" "}
            <span className="text-[#FDBB28]">PRECISELY</span>
          </h2>

          <p className="text-white/60 text-base leading-relaxed max-w-lg" style={{ fontFamily: "var(--font-inter)" }}>
            Media Pen delivers precision-driven creative solutions — on time, on brand, on every platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map(({ display, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <StatCard value={display} label={label} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
