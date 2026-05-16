import Link from "next/link";
import { EditorialHero } from "@/components/editorial-hero";
import { TrustBar } from "@/components/trust-bar";
import { CategoryStrip } from "@/components/category-strip";
import { CraftSection } from "@/components/craft-section";
import { StatsSection } from "@/components/stats-section";
import { ProductCard } from "@/components/product-card";
import { TestimonialsSection } from "@/components/testimonials-section";
import { InstagramSection } from "@/components/instagram-section";
import { MapSection } from "@/components/map-section";
import { getFeaturedProducts } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <main className="bg-bone">
      <EditorialHero />
      <TrustBar />
      <CategoryStrip />
      <CraftSection />
      <StatsSection />

      {/* Featured pieces */}
      <section className="bg-bone py-24 md:py-32 border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mb-16 md:mb-20 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">07 / Selected</p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.2rem,5.4vw,4.4rem)]">
                A small selection,
                <br />
                <span className="italic text-gold font-normal">
                  this week.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="text-[14px] leading-[1.7] text-ink-muted mb-4">
                A handful of pieces we are particularly fond of right now.
                Prices on request; weights in twenty-two-carat gold.
              </p>
              <Link
                href="/shop"
                className="eyebrow text-ink hover-underline"
              >
                View the atelier &nbsp;→
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <InstagramSection />
      <MapSection />
    </main>
  );
}
