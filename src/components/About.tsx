"use client";

import { Check } from "lucide-react";
import { ABOUT, SITE } from "@/lib/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32"
      style={{ background: "var(--bg-elev-1)" }}
    >
      <div className="container-x grid gap-12 md:grid-cols-12 items-center">
        {/* Portrait */}
        <Reveal className="md:col-span-5" y={32}>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-2 rounded-2xl"
              style={{ background: "var(--grad-cta-border)", opacity: 0.35, filter: "blur(0.5px)" }}
            />
            <div
              className="relative aspect-[4/5] rounded-2xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, var(--bg-elev-2), var(--surface))",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow-soft)",
              }}
            >
              {SITE.bradPortrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={SITE.bradPortrait}
                  alt={ABOUT.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div
                    className="h-20 w-20 rounded-full flex items-center justify-center font-display text-3xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                      border: "1px solid var(--accent-soft)",
                    }}
                  >
                    BB
                  </div>
                  <p className="text-[11px] tracking-[0.18em] uppercase" style={{ color: "var(--text-muted)" }}>
                    Portrait coming soon
                  </p>
                </div>
              )}
            </div>
            {/* Corner crop marks */}
            {(["tl", "tr", "bl", "br"] as const).map((c) => (
              <span
                key={c}
                aria-hidden
                className={`absolute h-3 w-3 ${
                  c === "tl"
                    ? "top-0 left-0 border-t border-l"
                    : c === "tr"
                    ? "top-0 right-0 border-t border-r"
                    : c === "bl"
                    ? "bottom-0 left-0 border-b border-l"
                    : "bottom-0 right-0 border-b border-r"
                }`}
                style={{ borderColor: "var(--accent)" }}
              />
            ))}
          </div>
        </Reveal>

        {/* Bio */}
        <Reveal className="md:col-span-7" delay={0.1}>
          <span className="eyebrow flex items-center gap-2">
            <span className="brand-dot" /> {ABOUT.eyebrow}
          </span>
          <h2 className="display-lg mt-4">
            {ABOUT.name}
            <span style={{ color: "var(--text-muted)" }}> — {ABOUT.title}</span>
          </h2>
          <p className="lead mt-5">{ABOUT.bio}</p>
          <ul className="mt-7 space-y-3 text-[14px]" style={{ color: "var(--text-dim)" }}>
            {ABOUT.bullets.map((b) => (
              <li key={b} className="flex gap-3">
                <Check className="h-4 w-4 mt-1 shrink-0" style={{ color: "var(--accent)" }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
