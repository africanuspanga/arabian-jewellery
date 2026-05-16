"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/products";

export function CategoryStrip() {
  return (
    <section className="bg-bone py-24 md:py-32 border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <div className="lg:col-span-1">
            <p className="eyebrow text-ink">01 / Browse</p>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.2rem,5.4vw,4.4rem)]">
              The Collections,
              <br />
              <span className="italic text-gold font-normal">arranged by hand.</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <p className="text-[14px] leading-[1.7] text-ink-muted">
              Three living libraries — bangles, bracelets, and necklaces — each piece selected
              and weighed in our atelier before it leaves our care.
            </p>
          </div>
        </div>

        {/* Editorial gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={i === 1 ? "md:translate-y-12" : ""}
            >
              <Link
                href={`/shop?category=${category.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] bg-paper overflow-hidden">
                  {category.image && (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-10 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  )}
                  {/* Subtle corner index */}
                  <span className="absolute top-5 left-5 eyebrow text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute top-5 right-5 eyebrow text-ink-soft">
                    {category.count} pieces
                  </span>
                </div>
                <div className="pt-6 flex items-baseline justify-between">
                  <h3 className="font-display text-2xl md:text-[28px] text-ink tracking-[-0.01em]">
                    {category.name}
                  </h3>
                  <span className="eyebrow text-ink group-hover:text-gold transition-colors">
                    View &nbsp;→
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
