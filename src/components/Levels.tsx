"use client";

import { Check } from "lucide-react";
import { LEVELS } from "@/lib/content";
import Reveal, { Stagger, StaggerItem } from "./Reveal";

export default function Levels() {
  return (
    <section
      id="levels"
      className="relative py-24 md:py-32"
      style={{ background: "var(--bg-elev-1)" }}
    >
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow flex items-center gap-2">
              <span className="brand-dot" /> Three Levels
            </span>
            <h2 className="display-lg mt-4">
              Built around where you actually are.
            </h2>
            <p className="lead mt-5">
              Every session is private and tailored to your business. Pick the level that matches your current skill — we work from there.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.12}>
          {LEVELS.map((lvl, i) => (
            <StaggerItem key={lvl.tag}>
              <article
                className={`card ring-border h-full flex flex-col ${i === 1 ? "md:scale-[1.015]" : ""}`}
                style={{
                  boxShadow: i === 1 ? "var(--shadow-card)" : undefined,
                }}
              >
                <header className="flex items-baseline justify-between">
                  <span
                    className="text-[11px] tracking-[0.22em] uppercase font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {lvl.tag}
                  </span>
                  {i === 1 && (
                    <span
                      className="text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                        border: "1px solid var(--accent-soft)",
                      }}
                    >
                      Most Booked
                    </span>
                  )}
                </header>
                <h3 className="display-md mt-3">{lvl.name}</h3>
                <p
                  className="mt-2 text-[14px] italic"
                  style={{ color: "var(--text-muted)" }}
                >
                  {lvl.blurb}
                </p>
                <div
                  className="my-6 h-px w-full"
                  style={{ background: "var(--border)" }}
                />
                <ul className="space-y-3 text-[14px]" style={{ color: "var(--text-dim)" }}>
                  {lvl.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Check
                        className="h-4 w-4 mt-1 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#book"
                  className="btn-ghost mt-8 w-full !justify-center"
                >
                  Book {lvl.name}
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
