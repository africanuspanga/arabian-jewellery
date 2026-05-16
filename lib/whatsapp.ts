const PRIMARY_WHATSAPP = "255767313134";
const SECONDARY_WHATSAPP = "255772000014";

export function getWhatsAppLink(product?: { name: string; weight: string; displayPrice: string }): string {
  const number = PRIMARY_WHATSAPP;
  let message: string;

  if (product) {
    message = `Hello Arabian Gems & Jewellery, I am interested in this product: ${product.name} | Weight: ${product.weight} | Price: ${product.displayPrice}. Please confirm availability.`;
  } else {
    message = "Hello Arabian Gems & Jewellery, I found your website and would like to know more about your collections.";
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppLink(): string {
  const message = "Hello Arabian Gems & Jewellery, I found your website and would like to know more about your collections.";
  return `https://wa.me/${PRIMARY_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppNumbers(): string[] {
  return ["+255 767 313 134", "+255 772 000 014"];
}
