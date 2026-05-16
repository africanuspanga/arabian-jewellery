"use client";

import { motion } from "framer-motion";

const reels = [
  { code: "DYSkSYeAS1J" },
  { code: "DYPv46SgCF4" },
  { code: "DX-F0GzgKhn" },
];

export function InstagramSection() {
  return (
    <section className="bg-bone border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mb-14 md:mb-20 items-end">
          <div className="lg:col-span-1">
            <p className="eyebrow text-ink">05 / Latest</p>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.2rem,5.4vw,4.4rem)]">
              From the workshop,
              <br />
              <span className="italic text-gold font-normal">in fragments.</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 flex flex-col gap-3">
            <p className="text-[14px] leading-[1.7] text-ink-muted">
              Glimpses of pieces in progress, posted as we make them.
            </p>
            <a
              href="https://instagram.com/arabian.jewellery.tz"
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow text-ink hover-underline self-start"
            >
              @arabian.jewellery.tz &nbsp;→
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-3">
          {reels.map((reel, i) => (
            <motion.div
              key={reel.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.85,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative bg-paper overflow-hidden"
              style={{ aspectRatio: "9 / 16" }}
            >
              <iframe
                src={`https://www.instagram.com/p/${reel.code}/embed/`}
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                scrolling="no"
                allowTransparency
                allow="encrypted-media"
                title={`Arabian Gems reel ${i + 1}`}
              />
              <span className="absolute top-4 left-4 z-10 eyebrow text-ink-soft mix-blend-difference">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
