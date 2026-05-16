"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/data/products";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

export function CategorySection() {
  return (
    <section className="bg-[#F0EAD8] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeInUp}
              className="bg-[#F5EFE3] rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.11)] transition-shadow duration-300 flex flex-col"
            >
              {/* Header */}
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A8C78] mb-1.5">
                Categories
              </p>
              <h3 className="font-heading text-2xl md:text-3xl text-[#1A1A1A] mb-5">
                {category.name}
              </h3>

              {/* Image */}
              <div className="relative flex-1 min-h-[180px] md:min-h-[200px] flex items-center justify-center mb-6 overflow-hidden rounded-xl bg-[#EDE6D4]">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={260}
                    height={260}
                    className="max-h-[200px] w-auto object-contain drop-shadow-md"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[#D9D0C0] opacity-60" />
                  </div>
                )}
              </div>

              {/* CTA */}
              <Link
                href={`/shop?category=${category.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#001228] text-white text-xs font-medium rounded-lg hover:bg-[#C9A227] hover:text-[#001228] transition-colors duration-200 self-start"
              >
                Check More Products
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
