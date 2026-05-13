"use client";

import { SITE } from "@/lib/content";
import Reveal from "./Reveal";

export default function Booking() {
  return (
    <section
      id="book"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "var(--bg-elev-1)" }}
    >
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, var(--accent-soft), transparent 60%)",
        }}
      />

      <div className="container-x relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow flex items-center justify-center gap-2">
              <span className="brand-dot" /> Book Your Session
            </span>
            <h2 className="display-lg mt-4">
              Pick a time. We'll meet in your account.
            </h2>
            <p className="lead mt-5 mx-auto">
              $300 per 60-minute private session. Live screen-share with Brad Brown inside your real Meta Ads account.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 mx-auto max-w-[920px]">
            {/* Premium frame around the GHL calendar */}
            <div
              className="relative rounded-2xl p-1"
              style={{ background: "var(--grad-cta-border)" }}
            >
              <div
                className="rounded-[14px] overflow-hidden relative"
                style={{
                  background: "var(--bg)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                {/* Header strip */}
                <div
                  className="flex items-center justify-between px-6 py-4"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--bg-elev-2), var(--bg-elev-1))",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="brand-dot" />
                    <span
                      className="text-[11px] uppercase tracking-[0.18em] font-medium"
                      style={{ color: "var(--text)" }}
                    >
                      Ad Lab · Private Booking
                    </span>
                  </div>
                  <span
                    className="text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    60 min · $300
                  </span>
                </div>

                {/* Calendar slot */}
                <div className="relative" style={{ minHeight: 640 }}>
                  {SITE.ghlCalendarUrl ? (
                    <iframe
                      src={SITE.ghlCalendarUrl}
                      title="Ad Lab Booking"
                      className="block w-full"
                      style={{ minHeight: 640, border: 0, background: "var(--bg)" }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-10 text-center">
                      <div
                        className="h-14 w-14 rounded-full flex items-center justify-center"
                        style={{
                          background: "var(--accent-soft)",
                          color: "var(--accent)",
                          border: "1px solid var(--accent-soft)",
                        }}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M7 3v3M17 3v3M3 9h18M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div>
                        <p className="display-md">Calendar loading...</p>
                        <p
                          className="mt-2 text-[13px]"
                          style={{ color: "var(--text-muted)" }}
                        >
                          Paste your GoHighLevel embed URL into{" "}
                          <code
                            className="px-1.5 py-0.5 rounded text-[12px]"
                            style={{ background: "var(--surface)", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}
                          >
                            SITE.ghlCalendarUrl
                          </code>{" "}
                          in <code className="text-[12px]" style={{ color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>src/lib/content.ts</code>.
                        </p>
                      </div>
                      <a href="mailto:brad@adlab.com" className="btn-primary mt-2">
                        Or email to book
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
