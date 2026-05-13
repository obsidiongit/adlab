"use client";

import { PROCESS } from "@/lib/content";
import Reveal, { Stagger, StaggerItem } from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32" style={{ background: "var(--bg)" }}>
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <span className="eyebrow flex items-center gap-2">
                <span className="brand-dot" /> The Ad Lab Method
              </span>
              <h2 className="display-lg mt-4">What happens in the hour.</h2>
            </div>
            <p className="lead md:max-w-md">
              Every session runs the same way: we get to work immediately. No orientation, no preamble — just your account, your goals, and sixty minutes of focused effort.
            </p>
          </div>
        </Reveal>

        <Stagger
          className="mt-14 grid gap-px"
          stagger={0.1}
        >
          <div
            className="grid gap-px rounded-2xl overflow-hidden"
            style={{
              gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
              background: "var(--border)",
            }}
          >
            <div
              className="grid"
              style={{
                gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
                gap: "1px",
                background: "var(--border)",
              }}
            >
              <div className="grid md:grid-cols-4 gap-px" style={{ background: "var(--border)" }}>
                {PROCESS.map((p) => (
                  <StaggerItem key={p.step}>
                    <div
                      className="p-7 md:p-8 h-full flex flex-col gap-3 transition-colors duration-300 hover:bg-[color:var(--bg-elev-2)]"
                      style={{ background: "var(--bg-elev-1)" }}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className="font-display text-[2.25rem] leading-none font-light"
                          style={{ color: "var(--accent)" }}
                        >
                          {p.step}
                        </span>
                        <span className="h-px flex-1" style={{ background: "var(--border)" }} />
                      </div>
                      <h3 className="text-[18px] font-medium tracking-[-0.01em]" style={{ color: "var(--text)" }}>
                        {p.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                        {p.body}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </div>
            </div>
          </div>
        </Stagger>
      </div>
    </section>
  );
}
