"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[calc(100vh-80px)] overflow-hidden"
      style={{ background: "linear-gradient(135deg, #000D1F 0%, #001228 40%, #001830 100%)" }}
    >
      {/* Radial glow on right side behind image */}
      <div className="absolute right-0 top-0 w-[55%] h-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 60% 50%, rgba(20,55,30,0.55) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center lg:min-h-[calc(100vh-80px)] gap-8 lg:gap-0">

          {/* ── Left: Text Content ── */}
          <motion.div
            className="w-full lg:w-[42%] flex flex-col items-center lg:items-start text-center lg:text-left pt-8 lg:pt-0 lg:pr-8"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="text-[11px] font-light uppercase tracking-[0.3em] text-[#B8B8B8] mb-5"
            >
              Jewelry Design With Love
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-heading text-4xl sm:text-5xl lg:text-[58px] xl:text-[66px] font-normal text-white leading-[1.08] mb-5"
            >
              The Perfect
              <br />
              Jewels For You
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-sm font-light text-[#B0B8B4] max-w-[380px] mb-8 leading-relaxed"
            >
              Welcoming in the spring season with an enchanting Emerald &amp; Diamond necklace with earrings.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-7 py-3 bg-[#C9A227] text-[#001228] text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#E8D5A3] transition-colors duration-200"
              >
                Buy Now
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-7 py-3 bg-transparent text-white text-xs font-medium uppercase tracking-[0.08em] border border-white/50 hover:border-white hover:bg-white/10 transition-colors duration-200"
              >
                Explore
              </Link>
            </motion.div>

            {/* Slide Navigation */}
            <motion.div
              variants={fadeUp}
              className="hidden lg:flex items-center gap-6 mt-12"
            >
              <button className="text-white/60 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-2xl text-white font-medium">01</span>
                <span className="text-sm text-[#6B7280]">/03</span>
              </div>
              <button className="text-white/60 hover:text-white transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>

          {/* ── Right: Hero Image + Hotspots ── */}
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

              {/* Hotspot Markers — Desktop only */}
              <div className="hidden lg:block">
                {/* Diamond marker */}
                <div className="absolute top-[16%] right-[4%] flex items-center gap-2">
                  {/* connector line */}
                  <div className="w-14 h-[1px] bg-white/30" />
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#C9A227]/60 flex items-center justify-center shadow-lg cursor-pointer hover:border-[#C9A227] transition-colors">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 3h12l4 6-10 13L2 9z" />
                    </svg>
                  </div>
                </div>

                {/* Emerald marker */}
                <div className="absolute top-[44%] right-[2%] flex items-center gap-2">
                  <div className="w-12 h-[1px] bg-white/30" />
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#C9A227]/60 flex items-center justify-center shadow-lg cursor-pointer hover:border-[#C9A227] transition-colors">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#22c55e" stroke="#15803d" strokeWidth="1.5">
                      <path d="M12 2L2 12l10 10 10-10L12 2z" />
                    </svg>
                  </div>
                </div>

                {/* Info Box */}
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

      {/* Mobile Slide Nav */}
      <div className="flex lg:hidden items-center justify-center gap-6 pb-8">
        <button className="text-white/60 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-baseline gap-1">
          <span className="font-heading text-2xl text-white font-medium">01</span>
          <span className="text-sm text-[#6B7280]">/03</span>
        </div>
        <button className="text-white/60 hover:text-white transition-colors">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
