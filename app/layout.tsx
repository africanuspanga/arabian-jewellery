import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arabian Gems & Jewellery — Heirloom 22kt Gold & Diamonds, Dar es Salaam",
  description:
    "Arabian Gems & Jewellery — heirloom 22kt gold, bridal sets, diamonds and rare gemstones, hand-finished in our atelier in Dar es Salaam since 2014.",
  keywords: [
    "gold jewellery",
    "diamond jewellery",
    "Arabian jewellery",
    "bridal sets",
    "22kt gold",
    "Dar es Salaam",
    "Tanzania",
  ],
  icons: {
    icon: "/Arabian%20Favicon.png",
    shortcut: "/Arabian%20Favicon.png",
    apple: "/Arabian%20Favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bone text-ink font-sans selection:bg-ink selection:text-bone">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
