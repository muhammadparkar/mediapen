"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ServiceCard {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  bgColor: string;
}

const CARDS: ServiceCard[] = [
  {
    icon: "celebration",
    title: "EVENT",
    subtitle: "MANAGEMENT",
    description: "End-to-end event production — from intimate corporate gatherings to landmark public spectacles in Doha.",
    accentColor: "#8B0000",
    bgColor: "#fff5f5",
  },
  {
    icon: "architecture",
    title: "EXHIBITION",
    subtitle: "& DISPLAY",
    description: "Custom stand design and fabrication. Transforming booth spaces into immersive brand environments.",
    accentColor: "#C69E63",
    bgColor: "#fffbf0",
  },
  {
    icon: "video_camera_front",
    title: "PHOTO &",
    subtitle: "VIDEOGRAPHY",
    description: "Cinematic production that captures the soul of your brand — from campaign shoots to corporate films.",
    accentColor: "#8B0000",
    bgColor: "#f8f8fc",
  },
];

const EXTRA_SERVICES = [
  "Sales Promotions", "Model & Casting",
  "Merchandising", "Corporate Gifts",
  "Brand Consulting", "Publications",
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const headerY = useTransform(scrollYProgress, [0, 0.4], [40, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section id="services" ref={sectionRef} className="relative py-[140px] bg-[#FAFAFA] overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-black/6" />

      <div className="relative z-10 px-6 max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-px w-10 bg-[#8B0000]" />
              <span className="text-[#8B0000] text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
                What We Do
              </span>
            </div>
            <h2 className="font-black text-[#1a1a1a] uppercase leading-[0.9] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "clamp(40px, 6vw, 72px)" }}>
              PROFESSIONAL
              <br />
              <span className="text-[#8B0000]">SERVICES</span>
            </h2>
          </div>

          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="self-start md:self-end border border-[#8B0000] text-[#8B0000] text-[10px] font-bold uppercase tracking-[0.2em] px-8 py-3.5 hover:bg-[#8B0000] hover:text-white transition-all duration-300 cursor-pointer flex items-center gap-2 group"
            style={{ fontFamily: "var(--font-inter)" }}
            whileHover={{ x: 3 }}
          >
            All Services
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ fontSize: "14px" }}>
              arrow_forward
            </span>
          </motion.a>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {CARDS.map(({ icon, title, subtitle, description, accentColor, bgColor }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[3/4] border border-black/8 overflow-hidden cursor-default shimmer-on-hover shadow-sm hover:shadow-md transition-shadow duration-300"
              style={{ background: bgColor, transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)" }}
            >
              {/* Hover top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: accentColor }} />

              {/* Ghost number */}
              <div className="absolute top-6 right-6">
                <span className="font-black text-black/5 text-[80px] leading-none select-none"
                  style={{ fontFamily: "var(--font-montserrat)" }}>
                  0{i + 1}
                </span>
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 space-y-5">
                <div className="w-14 h-14 flex items-center justify-center border border-black/10 group-hover:border-black/20 transition-colors duration-300"
                  style={{ background: `${accentColor}10` }}>
                  <span className="material-symbols-outlined"
                    style={{ fontSize: "28px", fontVariationSettings: "'FILL' 1", color: accentColor }}>
                    {icon}
                  </span>
                </div>

                <h3 className="text-[26px] font-black text-[#1a1a1a] uppercase leading-none"
                  style={{ fontFamily: "var(--font-montserrat)" }}>
                  {title}<br />
                  <span style={{ color: accentColor }}>{subtitle}</span>
                </h3>

                <p className="text-[#666] text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  {description}
                </p>

                <div className="h-px w-0 group-hover:w-full transition-all duration-500" style={{ background: accentColor }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* One-stop callout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="border border-black/8 bg-white p-10 md:p-14 shadow-sm"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-[#FDBB28]" />
                <span className="text-[#C69E63] text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ fontFamily: "var(--font-inter)" }}>
                  Full-Service
                </span>
              </div>
              <h3 className="text-[32px] font-black text-[#1a1a1a] uppercase leading-none" style={{ fontFamily: "var(--font-montserrat)" }}>
                ONE-STOP <span className="text-[#8B0000]">SHOP</span>
              </h3>
              <p className="text-[#666] text-sm leading-[1.9] italic">
                &ldquo;Always developing innovative ideas — a complete range of media services from sales promotions to corporate gifts and everything between.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {EXTRA_SERVICES.map((svc, i) => (
                <motion.div
                  key={svc}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1 h-1 bg-[#8B0000] rounded-full shrink-0" />
                  <span className="text-[#555] text-xs uppercase tracking-wider" style={{ fontFamily: "var(--font-inter)" }}>
                    {svc}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
