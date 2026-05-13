"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

type Props = {
  videoUrl?: string;
  poster?: string;
};

export default function VideoPlaceholder({ videoUrl, poster }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[920px] mx-auto"
    >
      {/* Decorative gradient ring */}
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl"
        style={{
          background: "var(--grad-cta-border)",
          opacity: 0.45,
          filter: "blur(0.5px)",
        }}
      />
      <div
        className="relative aspect-[16/9] rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, var(--bg-elev-1), var(--bg-elev-2))",
          boxShadow: "var(--shadow-soft)",
          border: "1px solid var(--border)",
        }}
      >
        {videoUrl ? (
          <iframe
            src={videoUrl}
            title="Ad Lab VSL"
            className="absolute inset-0 w-full h-full"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
            ) : (
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at center, color-mix(in oklab, var(--accent) 14%, transparent), transparent 60%)",
                }}
              />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Play video"
                className="group relative h-20 w-20 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105"
                style={{
                  background: "var(--accent)",
                  boxShadow: "0 18px 50px -12px var(--accent-glow)",
                }}
              >
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ background: "var(--accent)", opacity: 0.25 }}
                />
                <Play className="relative h-7 w-7 translate-x-[2px]" style={{ color: "var(--bg)" }} fill="currentColor" />
              </button>
              <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: "var(--text-muted)" }}>
                Watch · 2 min
              </p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
