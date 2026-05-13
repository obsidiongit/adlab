"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const { scrollY } = useScroll();
  // Glass intensifies as user scrolls
  const bgAlpha = useTransform(scrollY, [0, 120], [0, 0.7]);
  const blur = useTransform(scrollY, [0, 120], [0, 14]);
  const backdrop = useTransform(blur, (v) => `blur(${v}px) saturate(140%)`);
  const background = useTransform(
    bgAlpha,
    (v) => `color-mix(in oklab, var(--bg) ${v * 100}%, transparent)`
  );

  return (
    <motion.header
      style={{ background, backdropFilter: backdrop, WebkitBackdropFilter: backdrop }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-transparent"
    >
      <div className="container-x flex h-16 md:h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="brand-dot" />
          <span
            className="font-semibold tracking-[0.18em] uppercase text-[12px]"
            style={{ color: "var(--text)" }}
          >
            Ad Lab
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-9 text-[13px]" style={{ color: "var(--text-dim)" }}>
          <a className="hover:text-[color:var(--text)] transition-colors" href="#process">How It Works</a>
          <a className="hover:text-[color:var(--text)] transition-colors" href="#about">About</a>
        </nav>
        <a href="#book" className="btn-primary !py-[10px] !px-5 !text-[11px]">
          Book a Session
        </a>
      </div>
    </motion.header>
  );
}
