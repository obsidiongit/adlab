"use client";

import { TESTIMONIALS } from "@/lib/content";
import { Stagger, StaggerItem } from "./Reveal";

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32" style={{ background: "var(--bg)" }}>
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow flex items-center justify-center gap-2">
            <span className="brand-dot" /> What Clients Say
          </span>
          <h2 className="display-lg mt-4">
            One hour. Real movement.
          </h2>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.1}>
          {TESTIMONIALS.map((t, i) => (
            <StaggerItem key={i}>
              <figure
                className="card h-full flex flex-col"
                style={{
                  background:
                    "linear-gradient(180deg, var(--bg-elev-1), var(--bg-elev-2))",
                }}
              >
                <svg
                  aria-hidden
                  width="28"
                  height="22"
                  viewBox="0 0 28 22"
                  fill="none"
                  className="mb-5"
                  style={{ color: "var(--accent)" }}
                >
                  <path
                    d="M0 22V12.4C0 8.93 0.7 5.97 2.1 3.5C3.53 1.17 5.6 0 8.3 0V4.9C7.07 4.9 6.1 5.27 5.4 6C4.7 6.73 4.27 7.83 4.1 9.3H7.7V22H0ZM16.3 22V12.4C16.3 8.93 17 5.97 18.4 3.5C19.83 1.17 21.9 0 24.6 0V4.9C23.37 4.9 22.4 5.27 21.7 6C21 6.73 20.57 7.83 20.4 9.3H24V22H16.3Z"
                    fill="currentColor"
                  />
                </svg>
                <blockquote
                  className="font-display text-[1.15rem] leading-snug font-light"
                  style={{ color: "var(--text)" }}
                >
                  {t.quote}
                </blockquote>
                <figcaption
                  className="mt-6 pt-5 text-[13px] flex items-center gap-3"
                  style={{ borderTop: "1px solid var(--border)", color: "var(--text-dim)" }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <span>
                    <span style={{ color: "var(--text)" }}>{t.name}</span>{" "}
                    <span style={{ color: "var(--text-muted)" }}>· {t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
