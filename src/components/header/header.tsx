"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { CTA, NAV_LINKS, SCHOOL, WHATSAPP_NUMBER } from "@/lib/nav";
import { CtaButton } from "./cta-button";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { OpenStatus } from "./open-status";
import { isAutoScrolling, scrollToHref, scrollToTop } from "./scroll-to";
import { useActiveSection } from "./use-active-section";

const HREFS = NAV_LINKS.map((l) => l.href);

export function Header() {
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(HREFS);

  /* Entrance + scroll behaviour. */
  useGSAP(
    () => {
      gsap.set(root.current, { opacity: 1 });

      // Condensed glass state: always on, regardless of motion preference.
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          root.current!.dataset.scrolled = String(self.scroll() > 24);
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
          .from("[data-bar]", { yPercent: -140, opacity: 0, duration: 1.1 })
          .from("[data-logo]", { scale: 0.55, rotate: -40, opacity: 0, duration: 1.1 }, "-=0.85")
          .from("[data-brand-text]", { x: -12, opacity: 0, duration: 0.9 }, "-=0.8")
          .from("[data-nav-item]", { y: -16, opacity: 0, duration: 0.8, stagger: 0.07 }, "-=0.8")
          .from("[data-cta]", { x: 28, opacity: 0, duration: 0.9 }, "-=0.75");

        // Hide on scroll down / show on scroll up (skipped for reduced motion,
        // and never while a link-click scroll is in flight).
        let hidden = false;
        const toggle = (next: boolean) => {
          if (next === hidden) return;
          hidden = next;
          gsap.to("[data-bar]", {
            yPercent: hidden ? -160 : 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (isAutoScrolling()) return toggle(false);
            toggle(self.direction === 1 && self.scroll() > 240);
          },
        });
      });
    },
    { scope: root },
  );

  const close = useCallback(() => setOpen(false), []);

  /* Menu: scroll lock, Escape, focus trap, resize-to-desktop. */
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;

      const items = [
        ...document.querySelectorAll<HTMLElement>("#mobile-menu a[href], #mobile-menu button"),
        menuButton.current,
      ].filter((el): el is HTMLElement => el !== null);
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (!current || !items.includes(current)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && close();

    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    const focusTimer = window.setTimeout(
      () => document.querySelector<HTMLElement>("[data-menu-link]")?.focus(),
      500,
    );

    const button = menuButton.current;
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      button?.focus({ preventScroll: true });
    };
  }, [open, close]);

  const navigateFromMenu = useCallback(
    (href: string) => {
      close();
      window.setTimeout(() => scrollToHref(href), 450);
    },
    [close],
  );

  return (
    <header
      ref={root}
      data-scrolled="false"
      className="header-failsafe group/header fixed inset-x-0 top-0 z-50 opacity-0"
    >
      {/* Top scrim keeps the bar legible over future hero photography. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/80 via-black/30 to-transparent transition-opacity duration-700 group-data-[scrolled=true]/header:opacity-0"
      />

      <a
        href="#main"
        className="absolute left-4 top-3 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-medium text-black focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>

      <MobileMenu open={open} activeId={activeId} onNavigate={navigateFromMenu} />

      <div data-bar className="relative z-10 mx-auto max-w-[80rem] px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative flex h-[4.75rem] items-center justify-between gap-4 px-3 sm:h-20 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Glass background: compositor-only transitions (opacity/transform). */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 origin-top scale-[1.03] rounded-full border border-white/10 bg-black/60 opacity-0 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-700 ease-out-expo group-data-[scrolled=true]/header:scale-100 group-data-[scrolled=true]/header:opacity-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-16 -bottom-px -z-10 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition-opacity duration-700 group-data-[scrolled=true]/header:opacity-70"
          />

          <a
            href="#"
            aria-label={`${SCHOOL.name} — voltar ao início`}
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="group/logo flex items-center gap-3 justify-self-start sm:gap-4"
          >
            <span data-logo className="block size-14 shrink-0 sm:size-16">
              <Image
                src="/brand/yume-logo.webp"
                alt=""
                width={1474}
                height={1474}
                preload
                sizes="64px"
                className="size-full transition-transform duration-700 ease-out-expo group-hover/logo:rotate-[12deg] group-hover/logo:scale-110"
              />
            </span>
            <span data-brand-text className="flex flex-col whitespace-nowrap leading-none">
              <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.2em] text-white sm:text-[0.875rem]">
                Escola de Lutas
              </span>
              <span className="mt-1.5 text-eyebrow uppercase tracking-[0.26em] text-white/60">
                Osasco · SP
              </span>
            </span>
          </a>

          <DesktopNav activeId={activeId} />

          <div className="flex items-center gap-3 justify-self-end">
            <div className="hidden min-[1500px]:block">
              <OpenStatus />
            </div>

            <div data-cta className="hidden lg:block">
              <CtaButton href={CTA.href}>{CTA.label}</CtaButton>
            </div>

            {WHATSAPP_NUMBER && (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chamar no WhatsApp"
                className="grid size-12 place-items-center rounded-full bg-[#25D366] text-black transition-transform duration-300 hover:scale-105 lg:hidden"
              >
                <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.3 1.3-1.8 1.3-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3Z" />
                </svg>
              </a>
            )}

            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 grid size-12 place-items-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md transition-colors hover:bg-white/10 lg:hidden"
            >
              <span aria-hidden className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-full rounded bg-white transition-all duration-500 ease-out-expo ${
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full rounded bg-white transition-all duration-500 ease-out-expo ${
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
