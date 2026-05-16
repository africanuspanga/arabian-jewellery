"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SparkleCanvas } from "@/components/sparkle-canvas";

interface Slide {
  subtitle: string;
  headline: string;
  body: string;
  cta1: string;
  cta2: string;
  cta1Href: string;
  cta2Href: string;
  bgGradient: string;
  glowColor: string;
}

const slides: Slide[] = [
  {
    subtitle: "Jewelry Design With Love",
    headline: "The Perfect\nJewels For You",
    body: "Welcoming the season with an enchanting Emerald & Diamond necklace with earrings.",
    cta1: "Buy Now",
    cta2: "Explore",
    cta1Href: "/shop",
    cta2Href: "/shop",
    bgGradient: "135deg, #000D1F 0%, #001228 40%, #001830 100%",
    glowColor: "rgba(20,55,30,0.55)",
  },
  {
    subtitle: "Bridal Collection 2026",
    headline: "Radiant On\nYour Special Day",
    body: "Exquisite 22kt gold bridal sets crafted with precision for the most important moments of your life.",
    cta1: "View Bridal",
    cta2: "Enquire Now",
    cta1Href: "/shop?category=bridal+sets",
    cta2Href: "/contact",
    bgGradient: "135deg, #0E1A08 0%, #1A2A0A 40%, #0F1E08 100%",
    glowColor: "rgba(40,60,10,0.5)",
  },
  {
    subtitle: "Fine Gemstones",
    headline: "Diamonds &\nPrecious Stones",
    body: "Where diamonds meet rare gemstones — each piece a testament to nature's finest artistry and our master craftsmen.",
    cta1: "Shop Now",
    cta2: "Discover More",
    cta1Href: "/shop",
    cta2Href: "/about",
    bgGradient: "135deg, #0A1218 0%, #0D1825 40%, #0C1420 100%",
    glowColor: "rgba(15,30,55,0.5)",
  },
];

const slideVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.4, ease: "easeIn" as const } },
};

function MagneticButton({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className: string;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.35;
    const dy = (e.clientY - cy) * 0.35;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.18s ease", display: "inline-flex" }}
    >
      {children}
    </a>
  );
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  const slide = slides[current];

  return (
    <section
      className="relative min-h-[600px] lg:min-h-[calc(100vh-80px)] overflow-hidden"
      style={{ background: `linear-gradient(${slide.bgGradient})`, transition: "background 0.8s ease" }}
    >
      {/* Sparkle canvas */}
      <SparkleCanvas />

      {/* Radial glow */}
      <div
        className="absolute right-0 top-0 w-[55%] h-full pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 60% 50%, ${slide.glowColor} 0%, transparent 70%)`, transition: "background 0.8s ease" }}
      />

      {/* JEWELRY DESIGN WITH LOVE label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-2 z-10">
        <div className="h-[1px] w-8 bg-[rgba(201,162,39,0.4)]" />
        <p className="text-[10px] font-light uppercase tracking-[0.35em] text-[rgba(201,162,39,0.7)]">
          Jewelry Design With Love
        </p>
        <div className="h-[1px] w-8 bg-[rgba(201,162,39,0.4)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-0 z-10">
        <div className="flex flex-col lg:flex-row items-center lg:min-h-[calc(100vh-80px)] gap-8 lg:gap-0">

          {/* Left: Text */}
          <div className="w-full lg:w-[42%] flex flex-col items-center lg:items-start text-center lg:text-left pt-8 lg:pt-0 lg:pr-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col items-center lg:items-start"
              >
                <p className="text-[11px] font-light uppercase tracking-[0.3em] text-[#B8B8B8] mb-5">
                  {slide.subtitle}
                </p>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[58px] xl:text-[66px] font-normal text-white leading-[1.08] mb-5 whitespace-pre-line">
                  {slide.headline}
                </h1>

                <p className="text-sm font-light text-[#B0B8B4] max-w-[380px] mb-8 leading-relaxed">
                  {slide.body}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <MagneticButton
                    href={slide.cta1Href}
                    className="items-center justify-center px-7 py-3 bg-[#C9A227] text-[#001228] text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#E8D5A3] transition-colors duration-200"
                  >
                    {slide.cta1}
                  </MagneticButton>
                  <MagneticButton
                    href={slide.cta2Href}
                    className="items-center justify-center px-7 py-3 bg-transparent text-white text-xs font-medium uppercase tracking-[0.08em] border border-white/50 hover:border-white hover:bg-white/10 transition-colors duration-200"
                  >
                    {slide.cta2}
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide navigation — desktop */}
            <div className="hidden lg:flex items-center gap-6 mt-12">
              <button
                onClick={prev}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-2xl text-white font-medium">
                  {String(current + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-[#6B7280]">/{String(slides.length).padStart(2, "0")}</span>
              </div>
              <button
                onClick={next}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Next slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Hero image + hotspots */}
          <div className="w-full lg:w-[58%] relative flex items-center justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[520px] lg:max-w-[640px]"
            >
              <Image
                src="/images/hero.png"
                alt="Arabian Gems Bridal Jewellery Set"
                width={640}
                height={780}
                className="w-full h-auto object-contain"
                priority
              />

              {/* Hotspot markers — desktop only */}
              <div className="hidden lg:block">
                <div className="absolute top-[16%] right-[4%] flex items-center gap-2">
                  <div className="w-14 h-[1px] bg-white/30" />
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#C9A227]/60 flex items-center justify-center shadow-lg cursor-pointer hover:border-[#C9A227] transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h12l4 6-10 13L2 9z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute top-[44%] right-[2%] flex items-center gap-2">
                  <div className="w-12 h-[1px] bg-white/30" />
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#C9A227]/60 flex items-center justify-center shadow-lg cursor-pointer hover:border-[#C9A227] transition-colors">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#22c55e" stroke="#15803d" strokeWidth="1.5">
                      <path d="M12 2L2 12l10 10 10-10L12 2z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute top-[30%] right-[-185px] w-[195px] p-3.5 bg-[rgba(0,18,40,0.75)] backdrop-blur-sm border border-white/15 rounded-lg">
                  <p className="text-[11px] font-light text-[#C8D4CC] leading-relaxed">
                    Given the rarity of large diamonds, their price will increase with caratage. You will find, therefore, that a single 2 carat diamond outweighs two 1 carat diamonds.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile slide nav */}
      <div className="flex lg:hidden items-center justify-center gap-6 pb-6 relative z-10">
        <button onClick={prev} className="text-white/60 hover:text-white transition-colors" aria-label="Previous">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-baseline gap-1">
          <span className="font-heading text-2xl text-white font-medium">
            {String(current + 1).padStart(2, "0")}
          </span>
          <span className="text-sm text-[#6B7280]">/{String(slides.length).padStart(2, "0")}</span>
        </div>
        <button onClick={next} className="text-white/60 hover:text-white transition-colors" aria-label="Next">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              background: i === current ? "#C9A227" : "rgba(201,162,39,0.35)",
              transform: i === current ? "scale(1.3)" : "scale(1)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
