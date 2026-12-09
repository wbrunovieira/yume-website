"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV_LINKS } from "@/lib/nav";
import { scrollToHref } from "./scroll-to";

/**
 * Desktop navigation. One highlight pill rests on the current section,
 * glides to whatever is hovered/focused, then returns. Transform-only.
 */
export function DesktopNav({ activeId }: { activeId: string | null }) {
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useGSAP(() => () => gsap.killTweensOf(pill.current), { scope: list });

  const glideTo = useCallback((el: HTMLElement | null, instant = false) => {
    if (!pill.current || !list.current) return;
    if (!el) {
      gsap.to(pill.current, { opacity: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
      return;
    }
    // The pill is 100px wide and scaled to the link's width (li carries GSAP
    // transforms, so measure with rects instead of offsetLeft).
    const x = el.getBoundingClientRect().left - list.current.getBoundingClientRect().left;
    const scaleX = el.offsetWidth / 100;
    const hidden = Number(gsap.getProperty(pill.current, "opacity")) < 0.05;
    if (hidden || instant) gsap.set(pill.current, { x, scaleX });
    gsap.to(pill.current, {
      x,
      scaleX,
      opacity: 1,
      duration: instant ? 0 : 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  const rest = useCallback(
    (instant = false) =>
      glideTo(list.current?.querySelector<HTMLElement>("a[aria-current]") ?? null, instant),
    [glideTo],
  );

  // Follow the active section, and stay aligned when fonts load or the bar resizes.
  useEffect(() => {
    rest();
    if (!list.current) return;
    const observer = new ResizeObserver(() => rest(true));
    observer.observe(list.current);
    return () => observer.disconnect();
  }, [activeId, rest]);

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul ref={list} onMouseLeave={() => rest()} className="relative flex items-center">
        <span
          ref={pill}
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[100px] origin-left rounded-full bg-white/[0.09] opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_0_0_1px_rgba(255,255,255,0.06)]"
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
                onBlur={() => rest()}
                onClick={(e) => {
                  if (scrollToHref(link.href)) e.preventDefault();
                }}
                className="group relative block rounded-full px-3 py-2.5 text-nav xl:px-4 font-medium"
              >
                <span className="relative block overflow-hidden">
                  <span
                    className={`block transition-[transform,color] duration-500 ease-fluid group-hover:-translate-y-full ${
                      active ? "text-white" : "text-white/70"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-fluid group-hover:translate-y-0"
                  >
                    {link.label}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
