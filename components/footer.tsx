"use client";

import Link from "next/link";

const columns = [
  {
    heading: "The Maison",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Journal" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Shop",
    links: [
      { href: "/shop?category=bridal+sets", label: "Bridal Sets" },
      { href: "/shop?category=necklaces", label: "Necklaces" },
      { href: "/shop?category=bangles", label: "Bangles" },
      { href: "/shop?category=bracelets", label: "Bracelets" },
      { href: "/shop", label: "All Pieces" },
    ],
  },
  {
    heading: "Atelier",
    links: [
      { href: "https://wa.me/255767313134", label: "+255 767 313 134", external: true },
      { href: "https://wa.me/255772000014", label: "+255 772 000 014", external: true },
      { href: "mailto:info@arabiangems.co.tz", label: "info@arabiangems.co.tz", external: true },
      {
        href: "https://instagram.com/arabian.jewellery.tz",
        label: "@arabian.jewellery.tz",
        external: true,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-bone">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-24 pb-12 md:pt-32 md:pb-14">
        {/* Top: large wordmark + columns */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 pb-20 border-b border-bone/15">
          <div className="lg:col-span-5">
            <p className="eyebrow eyebrow-light mb-6">Newsletter</p>
            <h3 className="font-display text-bone leading-[1.0] tracking-[-0.02em] text-[clamp(2rem,4vw,3.2rem)] mb-8">
              Letters from
              <br />
              <span className="italic text-gold font-normal">the atelier.</span>
            </h3>
            <p className="text-[14px] leading-[1.7] text-bone/65 max-w-[380px] mb-6">
              New pieces, new commissions, and the occasional dispatch from Dar es Salaam.
              Once a season, no more.
            </p>
            <form
              className="flex items-center border-b border-bone/40 focus-within:border-bone transition-colors max-w-[420px]"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email"
                className="flex-1 bg-transparent text-bone placeholder:text-bone/40 text-[14px] py-3 outline-none"
              />
              <button
                type="submit"
                className="eyebrow eyebrow-light hover:text-bone transition-colors py-3 pl-4"
              >
                Subscribe →
              </button>
            </form>
          </div>

          {columns.map((col) => (
            <div key={col.heading} className="lg:col-span-2 lg:col-start-auto">
              <p className="eyebrow eyebrow-light mb-6">{col.heading}</p>
              <ul className="space-y-3.5">
                {col.links.map((l) => {
                  const cls =
                    "font-display text-[16px] text-bone/85 hover:text-gold transition-colors";
                  if ("external" in l && l.external) {
                    return (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cls}
                        >
                          {l.label}
                        </a>
                      </li>
                    );
                  }
                  return (
                    <li key={l.href}>
                      <Link href={l.href} className={cls}>
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1 lg:col-start-12">
            <p className="eyebrow eyebrow-light mb-6">Find Us</p>
            <p className="font-display text-[15px] text-bone/85 leading-[1.55]">
              Indira Gandhi
              <br />
              Street,
              <br />
              Dar es Salaam
            </p>
          </div>
        </div>

        {/* Mid: large wordmark */}
        <div className="py-16">
          <p className="font-display tracking-[-0.04em] leading-[0.85] text-bone/95 text-[clamp(4rem,16vw,18rem)]">
            Arabian Gems
            <span className="text-gold italic font-normal">.</span>
          </p>
        </div>

        {/* Bottom: legal */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 border-t border-bone/15">
          <p className="eyebrow eyebrow-light text-[10px]">
            © Arabian Gems & Jewellery · Twenty Twenty Six · All rights reserved
          </p>
          <p className="eyebrow eyebrow-light text-[10px]">
            Heirloom Atelier · Est. 2014 · Dar es Salaam
          </p>
        </div>
      </div>
    </footer>
  );
}
