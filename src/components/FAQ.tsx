"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ as FAQS } from "@/lib/content";
import Reveal from "./Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative py-24 md:py-32"
      style={{ background: "var(--bg-elev-1)" }}
    >
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow flex items-center gap-2">
              <span className="brand-dot" /> Common Questions
            </span>
            <h2 className="display-lg mt-4">Before you book.</h2>
          </div>
        </Reveal>

        <div className="mt-14 max-w-3xl">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.05}>
                <div
                  style={{
                    borderBottom: "1px solid var(--border-strong)",
                  }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span
                      className="text-[17px] font-medium leading-snug tracking-[-0.01em]"
                      style={{ color: "var(--text)" }}
                    >
                      {item.q}
                    </span>
                    <span
                      className="mt-0.5 shrink-0 h-5 w-5 rounded-full flex items-center justify-center transition-colors duration-200"
                      style={{
                        background: isOpen ? "var(--accent)" : "var(--accent-soft)",
                        color: isOpen ? "var(--bg)" : "var(--accent)",
                        border: "1px solid var(--accent-soft)",
                      }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        style={{
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          transition: "transform 260ms cubic-bezier(0.16,1,0.3,1)",
                        }}
                      >
                        <path
                          d="M5 1v8M1 5h8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <p
                          className="pb-6 text-[15px] leading-relaxed max-w-[62ch]"
                          style={{ color: "var(--text-dim)" }}
                        >
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
