"use client";

import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="relative w-full h-[220px] rounded-xl overflow-hidden p-[1px] bg-gradient-to-br from-[#8B0000]/60 via-[#1a1a1a] to-[#C69E63]/20">
      {/* Moving halo — crimson */}
      <motion.div
        className="absolute w-16 h-16 rounded-full blur-2xl"
        style={{ background: "rgba(139,0,0,0.5)" }}
        animate={{
          top: ["10%", "10%", "65%", "65%", "10%"],
          left: ["10%", "75%", "75%", "10%", "10%"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner card */}
      <div className="relative flex flex-col items-center justify-center w-full h-full rounded-[10px] border border-white/5 bg-gradient-to-br from-[#1a0000]/80 to-[#0a0a0a]/90 backdrop-blur-md">
        {/* Rotating ray — gold */}
        <motion.div
          className="absolute w-[180px] h-[40px] rounded-full blur-2xl"
          style={{ background: "rgba(198,158,99,0.12)" }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />

        {/* Value */}
        <motion.div
          className="text-5xl font-extrabold"
          style={{
            fontFamily: "var(--font-montserrat)",
            background: "linear-gradient(135deg, #FDBB28, #C69E63)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}
          animate={{
            textShadow: [
              "0 0 20px rgba(253,187,40,0.5)",
              "0 0 4px rgba(253,187,40,0.1)",
              "0 0 20px rgba(253,187,40,0.5)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          {value}
        </motion.div>

        {/* Label */}
        <div
          className="mt-3 text-xs tracking-widest text-[#C69E63] uppercase"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {label}
        </div>

        {/* Top line */}
        <motion.div
          className="absolute top-[12%] w-[70%] h-[1px] bg-gradient-to-r from-[#8B0000]/60 to-transparent"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        {/* Bottom line */}
        <motion.div
          className="absolute bottom-[12%] w-[70%] h-[1px] bg-gradient-to-r from-transparent to-[#C69E63]/40"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>
    </div>
  );
}
