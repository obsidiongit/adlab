"use client";

import { motion } from "framer-motion";
import { HERO, SITE } from "@/lib/content";
import VideoPlaceholder from "./VideoPlaceholder";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Hero glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--grad-hero)" }}
      />
      {/* Faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-dim) 1px, transparent 1px), linear-gradient(90deg, var(--text-dim) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 50% at 50% 0%, black 0%, transparent 70%)",
        }}
      />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span className="eyebrow flex items-center gap-2">
            <span className="brand-dot" /> {HERO.eyebrow}
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="display-xl mt-5 max-w-[22ch]"
            style={{ whiteSpace: "pre-line" }}
          >
            {HERO.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lead mt-6 mx-auto"
          >
            {HERO.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a href="#book" className="btn-primary">{HERO.ctaPrimary}</a>
            <a href="#process" className="btn-ghost">{HERO.ctaSecondary}</a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[12px]"
            style={{ color: "var(--text-muted)" }}
          >
            {HERO.trust.map((t, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="inline-block w-1 h-1 rounded-full" style={{ background: "var(--accent)" }} />
                <span className="tracking-[0.04em]">{t}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="mt-14 md:mt-20">
          <VideoPlaceholder videoUrl={SITE.videoUrl || undefined} />
        </div>
      </div>
    </section>
  );
}
