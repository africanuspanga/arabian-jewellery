"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppLink } from "@/lib/whatsapp";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const whatsappLink = getWhatsAppLink({
    name: product.name,
    weight: product.weight,
    displayPrice: product.displayPrice,
  });

  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("wishlist") || "[]") as string[];
      setWishlisted(stored.includes(product.id));
    } catch {
      // ignore
    }
  }, [product.id]);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const stored = JSON.parse(localStorage.getItem("wishlist") || "[]") as string[];
      const next = wishlisted
        ? stored.filter((id) => id !== product.id)
        : [...stored, product.id];
      localStorage.setItem("wishlist", JSON.stringify(next));
      setWishlisted(!wishlisted);
    } catch {
      // ignore
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: Math.min(index * 0.08, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] bg-paper overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-6 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {product.isNew && (
          <span className="absolute top-4 left-4 eyebrow text-ink">
            New · {String(index + 1).padStart(2, "0")}
          </span>
        )}
        {!product.isNew && (
          <span className="absolute top-4 left-4 eyebrow text-ink-soft">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <button
          onClick={toggleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
        >
          <Heart
            className="w-[18px] h-[18px] transition-colors"
            strokeWidth={1.5}
            style={{
              color: wishlisted ? "#B08D3C" : "currentColor",
              fill: wishlisted ? "#B08D3C" : "transparent",
            }}
          />
        </button>

        {/* WhatsApp affordance on hover */}
        <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="block text-center bg-ink text-bone py-3 text-[10.5px] uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </Link>

      {/* Meta */}
      <div className="pt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-display text-[19px] md:text-[20px] text-ink leading-tight tracking-[-0.01em] group-hover:text-gold transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="eyebrow text-ink-muted mt-2">
            {product.category} · {product.weight} · {product.karat}
          </p>
        </div>
        <p className="font-display text-[15.5px] text-ink whitespace-nowrap pt-0.5">
          {product.displayPrice}
        </p>
      </div>
    </motion.article>
  );
}
