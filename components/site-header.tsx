"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Atelier" },
  { href: "/about", label: "Maison" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-bone/90 backdrop-blur-md border-b border-rule"
          : "bg-bone border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-16 md:h-20">
          {/* Left: nav (desktop) / menu (mobile) */}
          <div className="flex items-center">
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <button
                    className="text-ink p-2 -ml-2 hover:text-gold transition-colors"
                    aria-label="Open menu"
                  >
                    <Menu className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-[88%] sm:w-[400px] bg-bone border-r border-rule p-0"
                >
                  <div className="flex flex-col h-full p-8">
                    <div className="flex justify-between items-center mb-12">
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="font-display text-xl text-ink tracking-tight"
                      >
                        Arabian Gems
                      </Link>
                      <SheetClose asChild>
                        <button
                          className="text-ink p-2 -mr-2"
                          aria-label="Close menu"
                        >
                          <X className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                      </SheetClose>
                    </div>
                    <nav className="flex flex-col">
                      {navLinks.map((link, i) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-baseline gap-4 py-5 border-b border-rule hover:pl-2 transition-[padding] duration-500"
                        >
                          <span className="eyebrow text-ink-soft text-[10px]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-3xl text-ink group-hover:text-gold transition-colors">
                            {link.label}
                          </span>
                        </Link>
                      ))}
                    </nav>
                    <div className="mt-auto pt-8 eyebrow text-ink-muted">
                      <p>Dar es Salaam · Tanzania</p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Desktop nav (left side) */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.slice(0, 3).map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[13px] tracking-wide hover-underline transition-colors ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: logo */}
          <Link
            href="/"
            className="flex items-center justify-center -mt-0.5"
            aria-label="Arabian Gems & Jewellery — Home"
          >
            <Image
              src="/Arabian Neww Logo.png"
              alt="Arabian Gems & Jewellery"
              width={220}
              height={64}
              priority
              className="h-10 md:h-14 w-auto"
            />
          </Link>

          {/* Right: nav (desktop) / icons */}
          <div className="flex items-center justify-end gap-7">
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.slice(3).map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[13px] tracking-wide hover-underline transition-colors ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-4">
              <button
                className="text-ink-muted hover:text-ink transition-colors hidden md:block"
                aria-label="Search"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>
              <button
                className="text-ink-muted hover:text-ink transition-colors"
                aria-label="Bag"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
