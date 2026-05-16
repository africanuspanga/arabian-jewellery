"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/data/products";
import { X } from "lucide-react";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = selectedCategory
    ? products.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    : products;

  const allFilter = (
    <button
      onClick={() => {
        setSelectedCategory(null);
        setShowFilters(false);
      }}
      className={`group flex items-baseline justify-between w-full py-2.5 text-left transition-colors ${
        selectedCategory === null ? "text-ink" : "text-ink-muted hover:text-ink"
      }`}
    >
      <span className="font-display text-[18px] tracking-[-0.01em]">
        All Pieces
      </span>
      <span className="eyebrow text-ink-soft">
        {products.length}
      </span>
    </button>
  );

  return (
    <main className="bg-bone">
      {/* Title */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-1">
              <p className="eyebrow text-ink">— Atelier</p>
            </div>
            <div className="lg:col-span-8">
              <h1 className="font-display text-ink leading-[0.95] tracking-[-0.02em] text-[clamp(2.6rem,7vw,6rem)]">
                Every piece,
                <br />
                <span className="italic text-gold font-normal">
                  laid out.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="text-[14px] leading-[1.75] text-ink-muted">
                {selectedCategory
                  ? `Filtered to ${selectedCategory.toLowerCase()}.`
                  : "The full record — bangles, bracelets, necklaces, bridal sets."}
                <br />
                Prices on request; commissions welcome.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Mobile toggle */}
          <div className="lg:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="eyebrow text-ink border-b border-ink pb-1"
            >
              {showFilters ? "Hide filters" : "Filter by category"}
            </button>
          </div>

          {/* Sidebar */}
          <aside
            className={`lg:col-span-2 ${
              showFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <p className="eyebrow text-ink">Categories</p>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-ink-muted"
                  aria-label="Close filters"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="border-t border-ink/25">
                <div className="border-b border-rule">{allFilter}</div>
                {categories.map((cat) => (
                  <div key={cat.id} className="border-b border-rule">
                    <button
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        setShowFilters(false);
                      }}
                      className={`group flex items-baseline justify-between w-full py-2.5 text-left transition-colors ${
                        selectedCategory === cat.name
                          ? "text-ink"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <span className="font-display text-[18px] tracking-[-0.01em]">
                        {cat.name}
                      </span>
                      <span className="eyebrow text-ink-soft">{cat.count}</span>
                    </button>
                  </div>
                ))}
              </div>

              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="mt-6 eyebrow text-ink hover-underline"
                >
                  Clear filter ×
                </button>
              )}
            </div>
          </aside>

          {/* Grid */}
          <div className="lg:col-span-10">
            <div className="flex items-baseline justify-between mb-10">
              <p className="eyebrow text-ink-muted">
                {String(filteredProducts.length).padStart(2, "0")} pieces
              </p>
              <p className="eyebrow text-ink-soft hidden md:block">
                Sort &nbsp;—&nbsp; Latest
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-16">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
