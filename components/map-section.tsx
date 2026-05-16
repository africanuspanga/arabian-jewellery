"use client";

import { motion } from "framer-motion";

const WHATSAPP_1 = "https://wa.me/255767313134";
const WHATSAPP_2 = "https://wa.me/255772000014";

const dispatch = [
  {
    label: "Address",
    body: (
      <>
        Indira Gandhi Street
        <br />
        Dar es Salaam, Tanzania
      </>
    ),
  },
  {
    label: "Telephone",
    body: (
      <>
        <a
          href={WHATSAPP_1}
          target="_blank"
          rel="noopener noreferrer"
          className="block hover-underline"
        >
          +255 767 313 134
        </a>
        <a
          href={WHATSAPP_2}
          target="_blank"
          rel="noopener noreferrer"
          className="block hover-underline mt-1"
        >
          +255 772 000 014
        </a>
      </>
    ),
  },
  {
    label: "Correspondence",
    body: (
      <a
        href="mailto:info@arabiangems.co.tz"
        className="hover-underline"
      >
        info@arabiangems.co.tz
      </a>
    ),
  },
  {
    label: "Hours",
    body: (
      <>
        Mon–Sat &nbsp; 9:00 – 19:00
        <br />
        Sunday &nbsp; By appointment
      </>
    ),
  },
];

export function MapSection() {
  return (
    <section className="bg-bone border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mb-14 md:mb-20 items-end">
          <div className="lg:col-span-1">
            <p className="eyebrow text-ink">06 / Visit</p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.2rem,5.4vw,4.4rem)]">
              The atelier sits
              <br />
              <span className="italic text-gold font-normal">on a quiet street.</span>
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: dispatch information */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="border-t border-ink/30">
              {dispatch.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[100px_1fr] gap-6 py-6 border-b border-rule"
                >
                  <span className="eyebrow text-ink-muted pt-0.5">{item.label}</span>
                  <div className="text-[14.5px] leading-[1.7] text-ink font-display">
                    {item.body}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_1}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 bg-ink text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
            >
              Write on WhatsApp
              <span aria-hidden>→</span>
            </a>
          </motion.div>

          {/* Right: map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div
              className="relative w-full overflow-hidden bg-paper"
              style={{ aspectRatio: "16 / 11" }}
            >
              <iframe
                src="https://maps.google.com/maps?q=Arabian+Gems+Jewellery+Indira+Gandhi+St+Dar+es+Salaam&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", filter: "grayscale(0.65) contrast(0.95)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Arabian Gems & Jewellery — Location"
              />
              <span className="absolute top-4 left-4 eyebrow bg-bone px-3 py-2">
                Plate II · Dar es Salaam
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
