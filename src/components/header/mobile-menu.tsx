"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CTA, NAV_LINKS, SCHOOL } from "@/lib/nav";
import { CtaButton } from "./cta-button";
import { OpenStatus } from "./open-status";
import { StudentLink } from "./student-link";

type Props = {
  open: boolean;
  activeId: string | null;
  onNavigate: (href: string) => void;
};

/** Full-screen menu revealed with a circular clip-path from the menu button. */
export function MobileMenu({ open, activeId, onNavigate }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { reduce: "(prefers-reduced-motion: reduce)", normal: "(prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const reduce = Boolean(ctx.conditions?.reduce);
          const line = gsap.timeline({
            paused: true,
            onReverseComplete: () => {
              gsap.set(root.current, { visibility: "hidden" });
            },
          });

          if (reduce) {
            line
              .set(root.current, { visibility: "visible", clipPath: "none" })
              .fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
          } else {
            line
              .set(root.current, { visibility: "visible" })
              .fromTo(
                root.current,
                { clipPath: "circle(0px at calc(100% - 44px) 44px)" },
                { clipPath: "circle(150% at calc(100% - 44px) 44px)", duration: 0.95, ease: "power4.inOut" },
              )
              .from("[data-menu-line]", { yPercent: 115, duration: 0.9, ease: "power4.out", stagger: 0.07 }, 0.35)
              .from("[data-menu-rule]", { scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "power4.out", stagger: 0.07 }, 0.35)
              .from("[data-menu-foot]", { y: 20, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }, 0.7);
          }
          tl.current = line;
          return () => {
            line.kill();
            tl.current = null;
          };
        },
      );
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!tl.current) return;
      if (open) tl.current.timeScale(1).play();
      else tl.current.timeScale(1.4).reverse();
    },
    { dependencies: [open] },
  );

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      style={{ visibility: "hidden" }}
      className="fixed inset-0 z-0 flex flex-col bg-[#070707] px-6 pb-8 pt-28 lg:hidden"
    >
      {/* Mesh gradient: two red orbs and a warm floor glow. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-1/4 size-[26rem] rounded-full bg-brand/25 blur-[120px]" />
        <div className="absolute -left-40 top-[8%] size-[20rem] rounded-full bg-[#7a0200]/30 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(90%_70%_at_50%_100%,rgba(250,7,9,0.2),transparent_70%)]" />
      </div>
      <ul className="relative flex flex-1 flex-col justify-center">
        {NAV_LINKS.map((link) => (
          <li key={link.href} className="relative">
            <a
              href={link.href}
              data-menu-link
              aria-current={activeId === link.href ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className="group flex items-baseline gap-4 overflow-hidden py-3"
            >
              <span data-menu-line className="flex w-full items-center justify-between gap-4">
                <span
                  className={`font-display text-menu font-bold uppercase italic leading-[0.95] tracking-[0.01em] transition-colors group-active:text-brand ${
                    activeId === link.href
                      ? "text-brand"
                      : "bg-gradient-to-b from-white to-white/65 bg-clip-text text-transparent"
                  }`}
                >
                  {link.label}
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-6 shrink-0 text-white/40 transition-[transform,color] duration-500 ease-fluid group-active:translate-x-1 group-active:-translate-y-1 group-active:text-brand"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
                </svg>
              </span>
            </a>
            <span data-menu-rule aria-hidden className="absolute bottom-0 h-px w-full bg-gradient-to-r from-white/25 via-white/8 to-transparent" />
          </li>
        ))}
      </ul>

      <div className="relative mt-8 flex flex-col gap-5">
        <div data-menu-foot>
          <CtaButton href={CTA.href} size="lg" onNavigate={() => onNavigate(CTA.href)} className="w-full justify-center">
            {CTA.label}
          </CtaButton>
        </div>
        <div data-menu-foot>
          <StudentLink variant="block" />
        </div>
        <div data-menu-foot>
          <OpenStatus />
        </div>
        <div data-menu-foot className="flex items-end justify-between gap-4 text-[0.9375rem] leading-snug text-white/65">
          <p>
            {SCHOOL.address}
            <br />
            {SCHOOL.city}
          </p>
          <a
            href={SCHOOL.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-colors hover:text-brand"
          >
            {SCHOOL.instagram}
          </a>
        </div>
      </div>
    </div>
  );
}
