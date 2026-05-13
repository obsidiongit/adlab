"use client";

import { FOOTER } from "@/lib/content";

export default function Footer() {
  return (
    <footer
      className="py-10 md:py-12"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="container-x flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[12px]" style={{ color: "var(--text-muted)" }}>
        <div className="flex items-center gap-2.5">
          <span className="brand-dot" />
          <span className="uppercase tracking-[0.18em] font-medium" style={{ color: "var(--text-dim)" }}>
            Ad Lab
          </span>
          <span className="hidden md:inline mx-2" style={{ color: "var(--border-strong)" }}>·</span>
          <span className="hidden md:inline">{FOOTER.tagline}</span>
        </div>
        <span>{FOOTER.rights}</span>
      </div>
    </footer>
  );
}
