"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useAudio } from "@/components/AudioContext";

const VIDEO_ID = "ZWFtNVO4COk";

const MARQUEE_ITEMS = [
  "EVENT MANAGEMENT",
  "EXHIBITION DESIGN",
  "PHOTOGRAPHY",
  "VIDEOGRAPHY",
  "BRAND CONSULTING",
  "CORPORATE GIFTS",
  "PRODUCTION",
  "PUBLISHING",
];

export default function Hero() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [muted, setMuted] = useState(true);
  const { audioActive, setAudioActive } = useAudio();
  const heroInView = useInView(sectionRef, { margin: "-10% 0px -10% 0px" });

  const postYT = (func: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: "" }),
      "*"
    );
  };

  const toggleMute = () => {
    if (muted) {
      postYT("unMute");
      setMuted(false);
      setAudioActive(true);
    } else {
      postYT("mute");
      setMuted(true);
      setAudioActive(false);
    }
  };

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        className="relative overflow-hidden noise-overlay isolate"
        style={{ height: "max(100vh, 56.25vw)" }}
      >
        {/* Video BG */}
        <iframe
          ref={iframeRef}
          className="absolute z-0 pointer-events-none"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "max(100%, 177.78vh)",
            height: "max(100%, 56.25vw)",
          }}
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playlist=${VIDEO_ID}&enablejsapi=1&start=5`}
          allow="autoplay; encrypted-media"
          title="Hero background"
        />

        {/* Dark overlay */}
        <div
          className="absolute inset-0 z-[1] transition-opacity duration-700"
          style={{
            background: audioActive
              ? "rgba(10,10,10,0.1)"
              : "radial-gradient(ellipse at center, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.85) 100%)",
          }}
        />

        {/* Crimson bloom — bottom-left */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none transition-opacity duration-700"
          style={{
            opacity: audioActive ? 0 : 1,
            background:
              "radial-gradient(ellipse 50% 50% at 10% 90%, rgba(139,0,0,0.22) 0%, transparent 70%)",
          }}
        />

        {/* Bottom vignette */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/2 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,1) 0%, transparent 100%)",
          }}
        />

        {/* ── MAIN CONTENT — centered layout like reference ── */}
        <AnimatePresence>
          {!audioActive && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pb-12"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="h-px w-8 bg-[#8B0000]" />
                <span
                  className="text-[#C69E63] text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Qatar&apos;s Leading Creative House
                </span>
                <div className="h-px w-8 bg-[#8B0000]" />
              </motion.div>

              {/* Glass shimmer headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="glass-headline font-black uppercase leading-none tracking-[-0.03em] mb-8"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "clamp(36px, 7vw, 90px)",
                }}
              >
                BRINGING
                <br />
                BRANDS TO LIFE
              </motion.h1>

              {/* Sub */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="text-[#e3beb8]/75 text-sm md:text-base max-w-xl leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Expertly crafting provocative advertising services and
                world-class media solutions in the heart of Doha.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-wrap items-center justify-center gap-4"
              >
                <button
                  onClick={() =>
                    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group relative overflow-hidden bg-[#8B0000] text-white px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#FDBB28] hover:text-black transition-all duration-400 cursor-pointer cinematic-glow"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Our Services
                  <span className="absolute inset-0 bg-white/10 translate-x-[-100%] skew-x-[-15deg] group-hover:translate-x-[200%] transition-transform duration-500" />
                </button>
                <button
                  onClick={() =>
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="border border-[#C69E63]/50 text-[#C69E63] px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:border-[#C69E63] hover:bg-[#C69E63]/8 transition-all duration-400 cursor-pointer"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Get in Touch
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic hint */}
        <AnimatePresence>
          {audioActive && (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute inset-0 z-20 flex items-end justify-center pb-24 pointer-events-none"
            >
              <p
                className="text-[#C69E63]/40 text-[9px] uppercase tracking-[0.3em]"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Tap mute to return
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll indicator */}
        <AnimatePresence>
          {muted && (
            <motion.div
              key="scroll"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 1 }}
              className="absolute bottom-[52px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1 pointer-events-none"
            >
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <span className="material-symbols-outlined text-[#C69E63]/40" style={{ fontSize: "22px" }}>
                  keyboard_arrow_down
                </span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Marquee — pinned to bottom inside section */}
        <AnimatePresence>
          {!audioActive && (
            <motion.div
              key="marquee"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-white/[0.06] py-3 bg-black/50 backdrop-blur-sm"
            >
              <motion.div
                className="flex gap-0 whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
              >
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#C69E63]/45 flex items-center"
                    style={{ fontFamily: "var(--font-inter)", paddingRight: "48px" }}
                  >
                    {item}
                    <span className="w-1 h-1 rounded-full bg-[#8B0000]/60 inline-block ml-12" />
                  </span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Fixed mute button — above call button, hides when hero out of view */}
      <AnimatePresence>
        {heroInView && (
          <motion.button
            key="mute-fixed"
            onClick={toggleMute}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-[112px] right-8 z-50 flex items-center gap-0 overflow-hidden bg-[#8B0000] text-white p-4 cinematic-glow cursor-pointer group"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>
              {muted ? "volume_off" : "volume_up"}
            </span>
            <span
              className="max-w-0 group-hover:max-w-[100px] overflow-hidden transition-all duration-500 text-[10px] font-bold uppercase tracking-[0.18em] whitespace-nowrap group-hover:ml-2"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {muted ? "Unmute" : "Mute"}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
