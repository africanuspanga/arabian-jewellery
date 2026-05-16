export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  material: string;
  price: number;
  displayPrice: string;
  weight: string;
  karat: string;
  image: string;
  gallery: string[];
  description: string;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "22kt Gold Bridal Necklace Set",
    slug: "22kt-gold-bridal-necklace-set",
    category: "Bridal Sets",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "37.17g",
    karat: "22kt",
    image: "/images/hero.png",
    gallery: ["/images/hero.png", "/images/products/necklaces.png"],
    description: "Exquisite 22kt gold bridal necklace set featuring intricate filigree work with matching earrings. Perfect for weddings and special occasions.",
    tags: ["bridal", "22kt", "necklace", "earrings"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "2",
    name: "Gold Filigree Bangle",
    slug: "gold-filigree-bangle",
    category: "Bangles",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "25.50g",
    karat: "22kt",
    image: "/images/products/bangels.png",
    gallery: ["/images/products/bangels.png"],
    description: "Handcrafted gold filigree bangle with delicate floral patterns. A statement piece for any elegant occasion.",
    tags: ["bangle", "filigree", "22kt"],
    isFeatured: true,
    isNew: false,
  },
  {
    id: "3",
    name: "Diamond Snake Necklace Set",
    slug: "diamond-snake-necklace-set",
    category: "Necklaces",
    material: "Diamond",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "42.30g",
    karat: "18kt",
    image: "/images/products/necklaces.png",
    gallery: ["/images/products/necklaces.png"],
    description: "Stunning snake-inspired necklace set with brilliant-cut diamonds. Includes matching bracelet, ring, and earrings.",
    tags: ["diamond", "snake", "necklace", "bracelet", "ring", "earrings"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "4",
    name: "Gold Cuban Chain Bracelet",
    slug: "gold-cuban-chain-bracelet",
    category: "Bracelets",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "18.75g",
    karat: "22kt",
    image: "/images/products/bracelets.png",
    gallery: ["/images/products/bracelets.png"],
    description: "Classic Cuban chain bracelet in pure 22kt gold. Available in multiple thicknesses for the perfect look.",
    tags: ["bracelet", "chain", "22kt", "cuban"],
    isFeatured: true,
    isNew: false,
  },
  {
    id: "5",
    name: "Royal Gold Earring Pair",
    slug: "royal-gold-earring-pair",
    category: "Earrings",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "12.40g",
    karat: "22kt",
    image: "/images/hero.png",
    gallery: ["/images/hero.png"],
    description: "Royal-inspired drop earrings with intricate arabesque patterns. A perfect complement to any traditional attire.",
    tags: ["earrings", "22kt", "royal"],
    isFeatured: false,
    isNew: true,
  },
  {
    id: "6",
    name: "Diamond Studded Gold Ring",
    slug: "diamond-studded-gold-ring",
    category: "Rings",
    material: "Diamond",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "8.90g",
    karat: "18kt",
    image: "/images/products/necklaces.png",
    gallery: ["/images/products/necklaces.png"],
    description: "Elegant diamond-studded gold ring with a modern design. Perfect for engagements or as a statement piece.",
    tags: ["ring", "diamond", "18kt"],
    isFeatured: false,
    isNew: false,
  },
  {
    id: "7",
    name: "Traditional Gold Bangles Set",
    slug: "traditional-gold-bangles-set",
    category: "Bangles",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "45.00g",
    karat: "22kt",
    image: "/images/products/bangels.png",
    gallery: ["/images/products/bangels.png"],
    description: "Set of traditional gold bangles with detailed craftsmanship. A must-have for bridal trousseaus.",
    tags: ["bangles", "22kt", "bridal", "set"],
    isFeatured: false,
    isNew: true,
  },
  {
    id: "8",
    name: "Gold Chain Necklace",
    slug: "gold-chain-necklace",
    category: "Chains",
    material: "Gold",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "28.60g",
    karat: "22kt",
    image: "/images/products/bracelets.png",
    gallery: ["/images/products/bracelets.png"],
    description: "Elegant gold chain necklace with a timeless design. Perfect for daily wear or layering with pendants.",
    tags: ["chain", "necklace", "22kt"],
    isFeatured: false,
    isNew: false,
  },
  {
    id: "9",
    name: "Emerald & Diamond Bridal Set",
    slug: "emerald-diamond-bridal-set",
    category: "Bridal Sets",
    material: "Mixed",
    price: 1000000,
    displayPrice: "TZS 1,000,000",
    weight: "55.20g",
    karat: "22kt",
    image: "/images/hero.png",
    gallery: ["/images/hero.png", "/images/products/necklaces.png"],
    description: "Magnificent bridal set featuring emeralds and diamonds set in 22kt gold. The ultimate statement for your special day.",
    tags: ["bridal", "emerald", "diamond", "22kt"],
    isFeatured: true,
    isNew: true,
  },
];

export const categories = [
  { id: "bangles", name: "Bangles", image: "/images/products/bangels.png", count: 12 },
  { id: "bracelets", name: "Bracelets", image: "/images/products/bracelets.png", count: 8 },
  { id: "necklaces", name: "Necklaces", image: "/images/products/necklaces.png", count: 15 },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
}
