"use client";

const items = [
  "22kt Certified Gold",
  "Hand-finished in Dar es Salaam",
  "Bespoke Bridal Atelier",
  "Five-Hundred Original Designs",
  "Lifetime Restoration",
  "Stones Sourced at Origin",
];

export function TrustBar() {
  const stream = [...items, ...items, ...items];

  return (
    <div className="w-full bg-bone border-b border-rule overflow-hidden">
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap py-5 will-change-transform">
          {stream.map((label, i) => (
            <span
              key={i}
              className="flex items-center gap-10 px-6 eyebrow text-ink"
            >
              <span>{label}</span>
              <span aria-hidden className="text-gold text-[8px] align-middle">
                ✦
              </span>
            </span>
          ))}
        </div>
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bone to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bone to-transparent" />
      </div>
    </div>
  );
}
