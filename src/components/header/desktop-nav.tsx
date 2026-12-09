"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV_LINKS } from "@/lib/nav";
import { scrollToHref } from "./scroll-to";

/** Desktop navigation with a gliding hover pill and a text-roll effect. */
export function DesktopNav({ activeId }: { activeId: string | null }) {
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  useGSAP(() => () => gsap.killTweensOf(pill.current), { scope: list });

  const glideTo = (el: HTMLElement) => {
    const visible = Number(gsap.getProperty(pill.current, "opacity")) > 0.05;
    if (!visible) gsap.set(pill.current, { x: el.offsetLeft, width: el.offsetWidth });
    gsap.to(pill.current, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const hide = () => {
    gsap.to(pill.current, { opacity: 0, duration: 0.3, ease: "power2.out" });
  };

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul ref={list} onMouseLeave={hide} className="relative flex items-center gap-1">
        <span
          ref={pill}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-white/[0.08] opacity-0 ring-1 ring-white/10"
        />
        {NAV_LINKS.map((link) => {
          const active = activeId === link.href;
          return (
            <li key={link.href} data-nav-item>
              <a
                href={link.href}
                aria-current={active ? "location" : undefined}
                onMouseEnter={(e) => glideTo(e.currentTarget)}
                onFocus={(e) => glideTo(e.currentTarget)}
                onBlur={hide}
                onClick={(e) => {
                  if (scrollToHref(link.href)) e.preventDefault();
                }}
                className="group relative block rounded-full px-4 py-2.5 text-nav font-medium"
              >
                <span className="relative block overflow-hidden">
                  <span className="block text-white/70 transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
                  >
                    {link.label}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)] transition-transform duration-500 ease-out-expo ${
                    active ? "scale-100" : "scale-0"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
