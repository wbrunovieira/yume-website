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
    // Transform-only: the pill is 100px wide and scaled to the link's width.
    const scaleX = el.offsetWidth / 100;
    // li elements carry GSAP transforms, so offsetLeft is unreliable: measure against the list.
    const x = el.getBoundingClientRect().left - (list.current?.getBoundingClientRect().left ?? 0);
    const visible = Number(gsap.getProperty(pill.current, "opacity")) > 0.05;
    if (!visible) gsap.set(pill.current, { x, scaleX });
    gsap.to(pill.current, {
      x,
      scaleX,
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
    <nav aria-label="Principal" className="hidden justify-self-center lg:block">
      <ul ref={list} onMouseLeave={hide} className="relative flex items-center gap-1">
        <span
          ref={pill}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[100px] origin-left rounded-full bg-gradient-to-b from-white/[0.13] to-white/[0.04] opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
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
                className="group relative block rounded-full px-3 py-2.5 text-nav font-medium xl:px-4"
              >
                <span className="relative block overflow-hidden">
                  <span className="block text-white/70 transition-transform duration-500 ease-fluid group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-fluid group-hover:translate-y-0"
                  >
                    {link.label}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)] transition-transform duration-500 ease-fluid ${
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
