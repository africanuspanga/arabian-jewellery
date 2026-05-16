"use client";

import { useEffect, useState } from "react";
import { getGeneralWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={getGeneralWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Write to the atelier on WhatsApp"
      className={`fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-ink text-bone py-3 pl-4 pr-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-charcoal ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-bone"
        aria-hidden="true"
      >
        <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.6 2 2.17 6.43 2.17 11.87c0 1.74.46 3.43 1.32 4.93L2.1 22l5.36-1.4a9.84 9.84 0 0 0 4.58 1.16h.01c5.44 0 9.87-4.43 9.87-9.87 0-2.64-1.03-5.12-2.87-6.98zM12.05 20.1c-1.45 0-2.86-.39-4.09-1.12l-.29-.17-3.18.83.85-3.1-.19-.32a8.18 8.18 0 0 1-1.25-4.35c0-4.52 3.68-8.19 8.2-8.19 2.19 0 4.24.85 5.79 2.4a8.16 8.16 0 0 1 2.39 5.8c0 4.52-3.69 8.22-8.23 8.22zm4.5-6.13c-.25-.13-1.46-.72-1.69-.8-.23-.08-.39-.13-.55.13-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.13-1.04-.38-1.98-1.22a7.5 7.5 0 0 1-1.37-1.71c-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.81-.2-.48-.4-.42-.55-.42l-.47-.01c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.13.16 1.73 2.64 4.18 3.7.59.25 1.04.41 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.28z" />
      </svg>
      <span className="eyebrow eyebrow-light text-[10px] tracking-[0.22em]">
        Write to us
      </span>
    </a>
  );
}
