"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const principles = [
  {
    no: "01",
    title: "Twenty-Two Carats",
    desc: "Sourced from refiners we have known for years, assayed in-house, and signed before it leaves the atelier.",
  },
  {
    no: "02",
    title: "Hand, then Machine",
    desc: "Hammers and pliers first, polish wheels second. The grammar is older than the workshop itself.",
  },
  {
    no: "03",
    title: "Bespoke as Routine",
    desc: "Most of what we make has never existed before — drawn from a single conversation, a single client, a single occasion.",
  },
  {
    no: "04",
    title: "A Piece Belongs to a Person",
    desc: "Every order is restored, re-polished and re-set, for as long as it is worn. There is no expiry on what we have made.",
  },
];

export function CraftSection() {
  return (
    <section className="bg-charcoal text-bone border-b border-rule-strong">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: image + caption */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/5] bg-charcoal-soft overflow-hidden">
              <Image
                src="/images/products/necklaces.png"
                alt="An Arabian Gems piece in the atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-10"
              />
              {/* Vertical caption */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <p className="font-display italic text-bone/70 text-sm">
                  — Workshop, Indira Gandhi Street
                </p>
                <p className="eyebrow eyebrow-light">Plate I</p>
              </div>
            </div>
          </motion.div>

          {/* Right: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="eyebrow eyebrow-light mb-8">02 / The Craft</p>

            <h2 className="font-display text-bone leading-[0.95] tracking-[-0.02em] text-[clamp(2.2rem,5vw,4rem)] mb-8">
              The slow work
              <br />
              <span className="italic text-gold font-normal">of becoming</span>
              <br />
              an heirloom.
            </h2>

            <p className="max-w-[480px] text-[15px] leading-[1.75] text-bone/70 mb-10">
              In a quieter corner of Dar es Salaam, we have been making gold the long way for
              over a decade — by hand, by name, by appointment. Every piece carries the weight
              of a tradition older than the country it sits in.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8 mb-12 border-t border-bone/15 pt-10">
              {principles.map((p) => (
                <div key={p.no} className="flex gap-5">
                  <span className="eyebrow eyebrow-light mt-1">{p.no}</span>
                  <div>
                    <h3 className="font-display text-xl text-bone mb-2 tracking-[-0.01em]">
                      {p.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-bone/65">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-bone/40 text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-bone hover:text-ink transition-colors duration-300"
              >
                Request a Consultation
                <span aria-hidden>→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
