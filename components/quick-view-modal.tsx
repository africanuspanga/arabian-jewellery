"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppLink } from "@/lib/whatsapp";
import type { Product } from "@/data/products";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(9,21,16,0.85)", backdropFilter: "blur(4px)" }}
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
              style={{ background: "#F5EFE3" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ background: "rgba(0,18,40,0.08)" }}
                aria-label="Close"
              >
                <X className="w-4 h-4 text-[#1A1A1A]" />
              </button>

              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div
                  className="sm:w-1/2 flex items-center justify-center p-8"
                  style={{ background: "#EDE6D4", minHeight: 280 }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={280}
                    height={280}
                    className="max-h-[280px] w-auto object-contain drop-shadow-md"
                  />
                </div>

                {/* Info */}
                <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A8C78] mb-1.5">
                      {product.category}
                    </p>
                    <h3 className="font-heading text-xl md:text-2xl text-[#1A1A1A] mb-3 leading-tight">
                      {product.name}
                    </h3>

                    <p className="text-xl font-semibold mb-3" style={{ color: "#C9A227" }}>
                      {product.displayPrice}
                    </p>

                    <span
                      className="inline-block px-3 py-1 rounded-full text-[11px] font-medium mb-4"
                      style={{ background: "#001228", color: "#E8D5A3" }}
                    >
                      {product.weight} · {product.karat}
                    </span>

                    <p className="text-sm text-[#3A3A3A] leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={getWhatsAppLink({
                        name: product.name,
                        weight: product.weight,
                        displayPrice: product.displayPrice,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 rounded-md text-xs font-semibold uppercase tracking-[0.06em] transition-colors duration-200"
                      style={{ background: "#C9A227", color: "#001228" }}
                    >
                      Order on WhatsApp
                    </a>
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center justify-center w-full py-2.5 rounded-md text-xs font-medium uppercase tracking-[0.06em] border transition-colors duration-200"
                      style={{
                        borderColor: "rgba(0,18,40,0.25)",
                        color: "#1A1A1A",
                      }}
                    >
                      View Full Details
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
