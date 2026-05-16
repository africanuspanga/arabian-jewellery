import Link from "next/link";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  const [lede, ...rest] = blogPosts;

  return (
    <main className="bg-bone">
      {/* Title */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Journal</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.6rem,7vw,6rem)]">
                The Journal,
                <br />
                <span className="italic text-gold font-normal">
                  in long-hand.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="text-[14px] leading-[1.75] text-ink-muted">
                Notes on gold, on stones, on the slow work of an atelier in
                Dar es Salaam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lede article */}
      {lede && (
        <section className="border-b border-rule">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
            <Link href={`/blog/${lede.slug}`} className="group block">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-7 order-2 lg:order-1">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="eyebrow text-ink">Featured</span>
                    <span className="h-px w-10 bg-ink/30" />
                    <span className="eyebrow text-ink-muted">
                      {lede.category}
                    </span>
                  </div>
                  <h2 className="font-display text-ink leading-[1.0] tracking-[-0.02em] text-[clamp(2rem,4.4vw,3.6rem)] mb-6 group-hover:text-gold transition-colors">
                    {lede.title}
                  </h2>
                  <p className="text-[15.5px] leading-[1.75] text-ink-muted max-w-[560px] mb-8">
                    {lede.excerpt}
                  </p>
                  <div className="flex items-center gap-4 eyebrow text-ink-muted">
                    <span>{lede.date}</span>
                    <span className="h-px w-6 bg-ink/30" />
                    <span>{lede.readTime}</span>
                  </div>
                </div>
                <div className="lg:col-span-5 order-1 lg:order-2">
                  <div
                    className={`relative aspect-[4/3] bg-gradient-to-br ${lede.coverGradient} overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-ink/15 group-hover:bg-ink/5 transition-colors" />
                    <div className="absolute inset-0 flex items-end p-6">
                      <span className="eyebrow eyebrow-light">
                        Plate I — {lede.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Index */}
      <section>
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Index</p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-display text-ink leading-[1.0] tracking-[-0.02em] text-[clamp(1.8rem,3.6vw,2.8rem)]">
                Further reading.
              </h2>
            </div>
          </div>

          <div className="border-t border-ink/30">
            {rest.map((post, i) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr_180px_120px] gap-6 items-baseline py-8 md:py-10 border-b border-rule hover:pl-2 transition-[padding] duration-500"
              >
                <span className="eyebrow text-ink-soft">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[20px] md:text-[26px] text-ink leading-tight tracking-[-0.01em] group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <span className="hidden md:block eyebrow text-ink-muted text-right">
                  {post.category}
                </span>
                <span className="hidden md:block eyebrow text-ink-muted text-right">
                  {post.readTime}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
