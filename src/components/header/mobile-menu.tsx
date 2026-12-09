"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CTA, NAV_LINKS, SCHOOL } from "@/lib/nav";
import { CtaButton } from "./cta-button";
import { OpenStatus } from "./open-status";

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
      className="fixed inset-0 z-0 flex flex-col bg-[#0b0b0b] px-6 pb-8 pt-28 lg:hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/3 size-[26rem] rounded-full bg-brand/25 blur-[120px]"
      />
      <ul className="relative flex flex-1 flex-col justify-center">
        {NAV_LINKS.map((link, i) => (
          <li key={link.href} className="relative">
            <a
              href={link.href}
              data-menu-link
              aria-current={activeId === link.href ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className="group flex items-baseline gap-4 overflow-hidden py-3.5"
            >
              <span data-menu-line className="flex items-baseline gap-4">
                <span className="font-mono text-sm text-brand">0{i + 1}</span>
                <span
                  className={`text-menu font-semibold leading-none tracking-tight transition-colors group-active:text-brand ${
                    activeId === link.href ? "text-brand" : "text-white"
                  }`}
                >
                  {link.label}
                </span>
              </span>
            </a>
            <span data-menu-rule aria-hidden className="absolute bottom-0 h-px w-full bg-white/10" />
          </li>
        ))}
      </ul>

      <div className="relative flex flex-col gap-6">
        <div data-menu-foot>
          <CtaButton href={CTA.href} size="lg" onNavigate={() => onNavigate(CTA.href)} className="w-full justify-center">
            {CTA.label}
          </CtaButton>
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
