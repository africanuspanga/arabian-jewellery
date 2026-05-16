"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Share2 } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import type { Product } from "@/data/products";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const whatsappLink = getWhatsAppLink({
    name: product.name,
    weight: product.weight,
    displayPrice: product.displayPrice,
  });

  const [activeImage, setActiveImage] = useState(0);

  const meta = [
    { label: "Material", value: product.material },
    { label: "Karat", value: product.karat },
    { label: "Weight", value: product.weight },
    { label: "Category", value: product.category },
  ];

  return (
    <main className="bg-bone">
      {/* Breadcrumb */}
      <div className="border-b border-rule">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-5">
          <div className="flex items-center gap-3 eyebrow text-ink-muted">
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span className="text-ink-soft">/</span>
            <Link href="/shop" className="hover:text-ink transition-colors">
              Atelier
            </Link>
            <span className="text-ink-soft">/</span>
            <span className="text-ink truncate">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-square bg-paper overflow-hidden">
              <Image
                src={product.gallery[activeImage] ?? product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-contain p-12 md:p-16"
                priority
              />
              <span className="absolute top-5 left-5 eyebrow text-ink-soft">
                Plate I
              </span>
              <span className="absolute top-5 right-5 eyebrow text-ink-soft">
                {product.karat} · {product.weight}
              </span>
            </div>

            {product.gallery.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-20 md:w-24 md:h-24 bg-paper overflow-hidden transition-opacity ${
                      i === activeImage ? "opacity-100" : "opacity-50 hover:opacity-80"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-contain p-2"
                    />
                    {i === activeImage && (
                      <span className="absolute inset-x-0 bottom-0 h-px bg-ink" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <p className="eyebrow text-ink-muted mb-6">{product.category}</p>

            <h1 className="font-display text-ink leading-[1.0] tracking-[-0.015em] text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8">
              {product.name}
            </h1>

            <p className="font-display text-[1.6rem] md:text-[1.9rem] text-ink mb-2 tracking-[-0.01em]">
              {product.displayPrice}
            </p>
            <p className="eyebrow text-ink-muted mb-10">
              Or on request — bespoke variants available
            </p>

            <div className="border-t border-ink/25">
              {meta.map((m) => (
                <div
                  key={m.label}
                  className="grid grid-cols-[100px_1fr] gap-6 py-3.5 border-b border-rule"
                >
                  <span className="eyebrow text-ink-muted pt-1">{m.label}</span>
                  <span className="font-display text-[15px] text-ink">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[14.5px] md:text-[15px] leading-[1.8] text-ink-muted mt-10">
              {product.description}
            </p>

            <div className="mt-12 flex flex-col gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-ink text-bone px-7 py-4 text-[11px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
              >
                Enquire on WhatsApp
                <span aria-hidden>→</span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <button
                  className="inline-flex items-center justify-center gap-2 border border-ink/30 text-ink px-5 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:border-ink transition-colors"
                  aria-label="Save"
                >
                  <Heart className="w-4 h-4" strokeWidth={1.5} />
                  Save
                </button>
                <button
                  onClick={() => {
                    if (typeof navigator !== "undefined" && navigator.share) {
                      navigator.share({
                        title: product.name,
                        url: typeof window !== "undefined" ? window.location.href : "",
                      });
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 border border-ink/30 text-ink px-5 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:border-ink transition-colors"
                >
                  <Share2 className="w-4 h-4" strokeWidth={1.5} />
                  Share
                </button>
              </div>
            </div>

            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-10">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="eyebrow text-ink-muted border border-rule px-3 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.aside>
        </div>
      </div>
    </main>
  );
}
