"use client";

const dispatch = [
  {
    label: "Telephone",
    items: [
      { value: "+255 767 313 134", href: "https://wa.me/255767313134" },
      { value: "+255 772 000 014", href: "https://wa.me/255772000014" },
    ],
  },
  {
    label: "Correspondence",
    items: [
      { value: "info@arabiangems.co.tz", href: "mailto:info@arabiangems.co.tz" },
    ],
  },
  {
    label: "Instagram",
    items: [
      {
        value: "@arabian.jewellery.tz",
        href: "https://instagram.com/arabian.jewellery.tz",
      },
    ],
  },
  {
    label: "Atelier",
    items: [{ value: "Indira Gandhi Street, Dar es Salaam" }],
  },
  {
    label: "Hours",
    items: [
      { value: "Mon–Sat &nbsp; 9:00 – 19:00" },
      { value: "Sunday &nbsp; By appointment" },
    ],
  },
];

export default function ContactPage() {
  return (
    <main className="bg-bone">
      {/* Title */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Contact</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.6rem,7vw,6rem)]">
                Write to us
                <br />
                <span className="italic text-gold font-normal">at any hour.</span>
              </h1>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="text-[14px] leading-[1.75] text-ink-muted">
                For commissions, restorations, valuations, or simply to ask
                about a piece we have not yet made — please use any of the
                channels below. WhatsApp is fastest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + dispatch */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink mb-8">Begin a Conversation</p>
              <form
                className="space-y-10"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you — we will be in touch.");
                }}
              >
                <div>
                  <label className="eyebrow text-ink-muted block mb-3">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-ink/30 focus:border-ink py-3 text-[16px] font-display text-ink placeholder:text-ink-soft transition-colors outline-none"
                    placeholder="Mrs Aisha Hassan"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-10">
                  <div>
                    <label className="eyebrow text-ink-muted block mb-3">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-transparent border-b border-ink/30 focus:border-ink py-3 text-[16px] font-display text-ink placeholder:text-ink-soft transition-colors outline-none"
                      placeholder="+255 ___ ___ ___"
                    />
                  </div>
                  <div>
                    <label className="eyebrow text-ink-muted block mb-3">
                      Email (optional)
                    </label>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b border-ink/30 focus:border-ink py-3 text-[16px] font-display text-ink placeholder:text-ink-soft transition-colors outline-none"
                      placeholder="your@email"
                    />
                  </div>
                </div>
                <div>
                  <label className="eyebrow text-ink-muted block mb-3">
                    What may we make for you?
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-transparent border-b border-ink/30 focus:border-ink py-3 text-[16px] font-display text-ink placeholder:text-ink-soft transition-colors outline-none resize-none"
                    placeholder="A bridal suite, a restoration, a single piece in mind…"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-ink text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
                >
                  Send the letter
                  <span aria-hidden>→</span>
                </button>
              </form>
            </div>

            {/* Dispatch column */}
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="eyebrow text-ink mb-8">Direct Lines</p>
              <div className="border-t border-ink/25">
                {dispatch.map((d) => (
                  <div
                    key={d.label}
                    className="grid grid-cols-[110px_1fr] gap-6 py-6 border-b border-rule"
                  >
                    <span className="eyebrow text-ink-muted pt-0.5">
                      {d.label}
                    </span>
                    <div className="text-[14.5px] leading-[1.7] font-display text-ink">
                      {d.items.map((it, i) =>
                        "href" in it && it.href ? (
                          <a
                            key={i}
                            href={it.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block hover-underline"
                            dangerouslySetInnerHTML={{ __html: it.value }}
                          />
                        ) : (
                          <p
                            key={i}
                            dangerouslySetInnerHTML={{ __html: it.value }}
                          />
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
