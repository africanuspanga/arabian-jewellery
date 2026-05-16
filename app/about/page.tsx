import Image from "next/image";
import Link from "next/link";

const milestones = [
  { year: "2014", note: "Atelier opens on Indira Gandhi Street" },
  { year: "2017", note: "First bridal commission for a client in Muscat" },
  { year: "2020", note: "Second workshop added for stone-setting" },
  { year: "2024", note: "Over one thousand commissions completed" },
];

export default function AboutPage() {
  return (
    <main className="bg-bone">
      {/* Title */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Maison</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.6rem,7vw,6rem)]">
                Arabian Gems
                <br />
                <span className="italic text-gold font-normal">
                  & Jewellery.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="text-[14px] leading-[1.75] text-ink-muted">
                An atelier of two rooms, three workbenches, and a kettle that
                has not been switched off since 2014.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lede + image */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] bg-paper overflow-hidden">
                <Image
                  src="/images/hero.png"
                  alt="A piece in progress"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-8"
                />
                <span className="absolute bottom-4 left-4 eyebrow text-ink-soft">
                  Plate I — Bridal Suite
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center">
              <p className="eyebrow text-ink mb-8">A Brief Account</p>
              <h2 className="font-display text-ink leading-[1.0] tracking-[-0.02em] text-[clamp(1.8rem,3.6vw,2.8rem)] mb-10">
                We have been making gold the long way for over a decade — by
                hand, by name, by appointment.
              </h2>
              <div className="text-[15px] leading-[1.85] text-ink-muted space-y-5">
                <p>
                  Arabian Gems & Jewellery began as a single workbench in a
                  back room behind the Indhiraghandi mosque, with a single
                  goldsmith and a single hammer. We have grown only as much
                  as we have needed to.
                </p>
                <p>
                  Our pieces are Arabian and Indian by inheritance, and
                  contemporary by intention. Heavy bridal sets, intricate
                  filigree, and diamonds set in twenty-two-carat gold —
                  drawn first on paper, then on the hand of the woman who
                  will wear them.
                </p>
                <p>
                  We are not in a hurry. Most pieces take weeks; the most
                  important ones, months. There are days the workshop is
                  closed because the right stone has not yet arrived.
                </p>
              </div>

              <div className="mt-12 flex flex-col sm:flex-row gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 bg-ink text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
                >
                  Begin a Commission
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-ink hover-underline px-2 py-4"
                >
                  Browse the atelier
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-paper border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Chronology</p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2rem,4.6vw,3.6rem)]">
                A short
                <span className="italic text-gold font-normal"> chronology</span>.
              </h2>
            </div>
          </div>

          <ol className="border-t border-ink/25">
            {milestones.map((m) => (
              <li
                key={m.year}
                className="grid grid-cols-[100px_1fr] md:grid-cols-[180px_1fr] gap-6 py-8 md:py-10 border-b border-rule"
              >
                <span className="font-display text-ink text-2xl md:text-3xl tracking-[-0.01em]">
                  {m.year}
                </span>
                <p className="text-[15px] md:text-[17px] leading-[1.55] text-ink font-display">
                  {m.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
