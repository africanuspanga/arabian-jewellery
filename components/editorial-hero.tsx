"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Slide {
  issue: string;
  category: string;
  headlineTop: string;
  headlineBottom: string;
  italicWord?: string;
  body: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  caption: string;
}

const slides: Slide[] = [
  {
    issue: "Vol. I",
    category: "The Bridal Edition",
    headlineTop: "The pieces",
    italicWord: "she",
    headlineBottom: "remembers.",
    body:
      "An enchanted emerald and diamond suite, hand-finished in 22kt. The first chapter of a season devoted to the women who wear them, and the men who watch.",
    primaryCta: { label: "Discover the suite", href: "/shop?category=bridal+sets" },
    secondaryCta: { label: "Book a consultation", href: "/contact" },
    image: "/images/hero.png",
    caption: "Emerald & Diamond Suite, 37.17g · 22kt",
  },
  {
    issue: "Vol. II",
    category: "On Craftsmanship",
    headlineTop: "Hammered,",
    headlineBottom: "by hand.",
    italicWord: "set",
    body:
      "Every clasp aligned, every facet inspected by eye. We keep the slow methods of a Gulf atelier — patience as a material in itself.",
    primaryCta: { label: "Inside the atelier", href: "/about" },
    secondaryCta: { label: "View the journal", href: "/blog" },
    image: "/images/products/bangels.png",
    caption: "Filigree bangle, 25.50g · 22kt",
  },
  {
    issue: "Vol. III",
    category: "Rare Stones",
    headlineTop: "Diamonds,",
    italicWord: "of",
    headlineBottom: "and other rarities.",
    body:
      "A small library of stones — set into chains, into cuffs, into rings worn by clients across three continents. Each entered our hands a story; each leaves them an heirloom.",
    primaryCta: { label: "See the collection", href: "/shop" },
    secondaryCta: { label: "Visit us in Dar", href: "/contact" },
    image: "/images/products/necklaces.png",
    caption: "Snake-link diamond necklace · price on request",
  },
];

const ROTATION_MS = 7800;

export function EditorialHero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    setCurrent(((i % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, ROTATION_MS);
    return () => clearInterval(id);
  }, [paused]);

  const slide = slides[current];

  return (
    <section
      className="relative bg-bone overflow-hidden border-b border-rule"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 min-h-[calc(100vh-5rem)] lg:min-h-[760px] py-10 lg:py-0">
          {/* Vertical Issue marker */}
          <aside className="hidden lg:flex col-span-1 flex-col items-start justify-between py-14">
            <div className="flex flex-col items-start gap-3">
              <span className="eyebrow text-ink">{slide.issue}</span>
              <div className="h-16 w-px bg-ink/30" />
            </div>
            <div className="rotate-180 [writing-mode:vertical-rl] eyebrow text-ink-muted">
              Spring · Twenty Twenty Six
            </div>
          </aside>

          {/* Text column */}
          <div className="lg:col-span-5 flex flex-col justify-center pt-4 lg:pt-0 lg:pr-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow eyebrow-strong mb-8">
                  {String(current + 1).padStart(2, "0")} &nbsp;—&nbsp; {slide.category}
                </p>

                <h1 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.6rem,6.2vw,5.4rem)]">
                  <span className="block">{slide.headlineTop}</span>
                  {slide.italicWord && (
                    <span className="block italic text-gold font-normal pl-[0.15em]">
                      {slide.italicWord}
                    </span>
                  )}
                  <span className="block">{slide.headlineBottom}</span>
                </h1>

                <p className="mt-10 max-w-[440px] text-[15px] leading-[1.7] text-ink-muted">
                  {slide.body}
                </p>

                <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
                  <Link
                    href={slide.primaryCta.href}
                    className="group inline-flex items-center gap-3 bg-ink text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
                  >
                    {slide.primaryCta.label}
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.5}
                    />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="text-[11px] uppercase tracking-[0.22em] text-ink hover-underline"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Image column */}
          <div className="lg:col-span-6 relative flex items-end">
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain object-bottom lg:object-center"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Caption */}
              <div className="absolute bottom-2 right-0 lg:bottom-10 lg:right-4 max-w-[200px] text-right">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={slide.caption}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="eyebrow text-ink-soft text-[9.5px] leading-[1.7]"
                  >
                    {slide.caption}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicator strip */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center pb-8 lg:pb-10 pt-2 gap-6">
          <div className="hidden lg:flex items-center gap-4">
            <span className="eyebrow text-ink-soft">Auto-advancing</span>
            <div className="h-px w-12 bg-rule-strong" />
          </div>
          <div className="flex items-center gap-3 mx-auto lg:mx-0 justify-self-center">
            {slides.map((s, i) => (
              <button
                key={s.issue}
                onClick={() => goTo(i)}
                aria-label={`Go to ${s.issue}`}
                className="group flex items-center gap-2 py-2"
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
                    i === current ? "w-14 bg-ink" : "w-6 bg-ink/30 group-hover:w-10 group-hover:bg-ink/60"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center justify-end gap-4">
            <button
              onClick={() => goTo(current - 1)}
              className="text-[11px] uppercase tracking-[0.22em] text-ink hover-underline"
            >
              Prev
            </button>
            <span className="text-ink-soft">·</span>
            <button
              onClick={() => goTo(current + 1)}
              className="text-[11px] uppercase tracking-[0.22em] text-ink hover-underline"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
