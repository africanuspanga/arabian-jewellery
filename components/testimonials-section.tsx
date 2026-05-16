"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";

const ROTATION_MS = 6500;

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    setCurrent(((i % testimonials.length) + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, ROTATION_MS);
    return () => clearInterval(id);
  }, [paused]);

  const t = testimonials[current];

  return (
    <section
      className="bg-paper border-b border-rule overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-36">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-3">
            <p className="eyebrow text-ink mb-6">04 / In Their Words</p>
            <p className="font-display italic text-ink text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.01em] max-w-[260px]">
              Letters from clients,
              <br />
              <span className="text-gold">unredacted.</span>
            </p>
          </div>

          <div className="lg:col-span-8 lg:col-start-5 min-h-[280px] md:min-h-[320px] relative">
            <AnimatePresence mode="wait">
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <span aria-hidden className="font-display text-gold text-[80px] md:text-[110px] leading-none mb-4 -ml-1">
                  &ldquo;
                </span>
                <blockquote className="font-display text-ink text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.25] tracking-[-0.01em] max-w-[820px]">
                  {t.text}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-6">
                  <span className="eyebrow text-ink">— {t.name}</span>
                  <span className="h-px w-12 bg-ink/30" />
                  <span className="text-[13px] text-ink-muted italic font-display">
                    {t.product}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {/* Pagination */}
            <div className="mt-14 flex items-center gap-3">
              {testimonials.map((tt, i) => (
                <button
                  key={tt.id}
                  onClick={() => goTo(i)}
                  aria-label={`Read ${tt.name}'s letter`}
                  className="group flex items-center gap-2"
                >
                  <span
                    className={`eyebrow transition-colors ${
                      i === current ? "text-ink" : "text-ink-soft group-hover:text-ink"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`block h-px transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === current
                        ? "w-12 bg-ink"
                        : "w-5 bg-ink/30 group-hover:w-9 group-hover:bg-ink/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
