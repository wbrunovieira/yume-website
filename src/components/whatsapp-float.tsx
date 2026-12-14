"use client";

import { useEffect, useState } from "react";
import { CTA, WHATSAPP_NUMBER } from "@/lib/nav";

/** Official WhatsApp glyph (speech bubble + handset). */
export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className} fill="currentColor">
      <path d="M16.004 3C8.837 3 3.008 8.83 3.008 15.996c0 2.29.6 4.528 1.738 6.5L3 29l6.68-1.71a12.95 12.95 0 0 0 6.32 1.636h.004C23.17 28.926 29 23.096 29 15.93 29 8.764 23.17 3 16.004 3Zm0 23.73h-.004a10.77 10.77 0 0 1-5.49-1.503l-.394-.234-3.964 1.016 1.058-3.865-.257-.397a10.74 10.74 0 0 1-1.652-5.75c0-5.946 4.84-10.786 10.79-10.786 5.946 0 10.72 4.776 10.72 10.72 0 5.947-4.837 10.8-10.807 10.8Zm5.92-8.08c-.324-.162-1.92-.947-2.218-1.055-.297-.108-.514-.162-.73.162-.216.324-.838 1.055-1.027 1.271-.19.217-.378.244-.703.082-.324-.163-1.37-.505-2.608-1.61-.964-.86-1.615-1.922-1.804-2.246-.19-.324-.02-.5.142-.661.146-.145.325-.379.487-.568.162-.19.216-.325.324-.541.108-.217.054-.406-.027-.568-.081-.163-.73-1.76-1-2.41-.263-.633-.53-.547-.73-.557l-.622-.011a1.193 1.193 0 0 0-.865.406c-.297.325-1.135 1.11-1.135 2.705 0 1.596 1.162 3.138 1.324 3.354.162.217 2.287 3.492 5.54 4.897.774.334 1.378.534 1.849.683.777.247 1.484.212 2.043.129.623-.093 1.92-.785 2.19-1.543.27-.758.27-1.407.19-1.543-.082-.135-.298-.216-.622-.379Z" />
    </svg>
  );
}

/**
 * Classic floating WhatsApp button, bottom-right.
 * Hidden on the hero (which has its own WhatsApp CTA); slides in once the visitor scrolls on.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  // The hero has its own WhatsApp button: show this one once the visitor scrolls past it.
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio < 0.5), {
      threshold: [0, 0.5, 1],
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  if (!WHATSAPP_NUMBER) return null;

  return (
    <a
      href={CTA.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Yume no WhatsApp"
      tabIndex={visible ? 0 : -1}
      data-visible={visible}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 transition-[translate,opacity] duration-700 ease-fluid data-[visible=false]:pointer-events-none data-[visible=false]:translate-y-6 data-[visible=false]:opacity-0 sm:bottom-8 sm:right-8"
    >
      {/* Label that slides out on hover (pointer devices only) */}
      <span className="pointer-events-none hidden translate-x-3 rounded-full bg-white px-4 py-2 text-sm font-medium text-black opacity-0 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)] transition-[translate,opacity] duration-500 ease-fluid group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Fale com a gente
      </span>

      <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_-12px_rgba(37,211,102,0.55),inset_0_1px_1px_rgba(255,255,255,0.35)] ring-1 ring-white/20 transition-transform duration-500 ease-fluid group-hover:scale-105 group-active:scale-95 sm:size-16">
        {/* Soft pulse ring */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-0 motion-safe:animate-[wa-pulse_2.8s_cubic-bezier(0.16,1,0.3,1)_infinite]"
        />
        <WhatsAppGlyph className="relative size-8 sm:size-9" />
      </span>
    </a>
  );
}
