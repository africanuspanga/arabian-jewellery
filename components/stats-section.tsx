"use client";

import { motion } from "framer-motion";

interface Stat {
  numeral: string;
  unit?: string;
  label: string;
  note: string;
}

const stats: Stat[] = [
  {
    numeral: "500",
    unit: "+",
    label: "Original Designs",
    note: "Hand-drafted, hand-finished",
  },
  {
    numeral: "1,000",
    unit: "+",
    label: "Clients Served",
    note: "Across three continents",
  },
  {
    numeral: "10",
    unit: "+",
    label: "Years in Practice",
    note: "Indira Gandhi Street, Dar es Salaam",
  },
  {
    numeral: "22",
    unit: "kt",
    label: "Gold Purity",
    note: "Assayed and signed in-house",
  },
];

export function StatsSection() {
  return (
    <section className="bg-bone border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mb-16">
          <div className="lg:col-span-1">
            <p className="eyebrow text-ink">03 / Practice</p>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4.6vw,3.6rem)]">
              A decade of quiet hours, <span className="italic text-gold font-normal">measured.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-14 lg:gap-y-0 lg:divide-x lg:divide-rule">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`px-2 lg:px-8 ${i === 0 ? "lg:pl-0" : ""}`}
            >
              <p className="font-display text-ink tracking-[-0.04em] leading-none text-[clamp(3.4rem,8vw,6.5rem)]">
                {s.numeral}
                {s.unit && (
                  <span className="text-gold text-[0.55em] align-top ml-1 italic font-normal">
                    {s.unit}
                  </span>
                )}
              </p>
              <p className="mt-5 eyebrow text-ink">{s.label}</p>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-ink-muted">
                {s.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
