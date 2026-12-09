"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { CTA, NAV_LINKS, SCHOOL } from "@/lib/nav";
import { CtaButton } from "./cta-button";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { scrollToHref } from "./scroll-to";
import { useActiveSection } from "./use-active-section";

const HREFS = NAV_LINKS.map((l) => l.href);

export function Header() {
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(HREFS);

  /* Entrance + scroll behaviour (condensed glass bar, hide on scroll down). */
  useGSAP(
    () => {
      gsap.set(root.current, { opacity: 1 });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
          .from("[data-bar]", { yPercent: -140, opacity: 0, duration: 1.1 })
          .from("[data-logo]", { scale: 0.55, rotate: -40, opacity: 0, duration: 1.1 }, "-=0.85")
          .from("[data-nav-item]", { y: -16, opacity: 0, duration: 0.8, stagger: 0.07 }, "-=0.8")
          .from("[data-cta]", { x: 28, opacity: 0, duration: 0.9 }, "-=0.75");
      });

      let hidden = false;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          root.current!.dataset.scrolled = String(y > 24);

          const shouldHide = self.direction === 1 && y > 240;
          if (shouldHide !== hidden && (shouldHide || self.direction === -1 || y <= 240)) {
            hidden = shouldHide;
            gsap.to("[data-bar]", {
              yPercent: hidden ? -160 : 0,
              duration: 0.7,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        },
      });
    },
    { scope: root },
  );

  const close = useCallback(() => setOpen(false), []);

  /* Scroll lock, Escape key, focus management, close when resizing to desktop. */
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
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
      className="group/header fixed inset-x-0 top-0 z-50 opacity-0"
    >
      <a
        href="#main"
        className="absolute left-4 top-3 z-[70] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-medium text-black focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>

      <MobileMenu open={open} activeId={activeId} onNavigate={navigateFromMenu} />

      <div data-bar className="relative z-10 mx-auto max-w-[78rem] px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative flex h-16 items-center justify-between gap-4 px-3 sm:px-4">
          {/* Glass background: compositor-only transitions (opacity/transform). */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 origin-top scale-[1.03] rounded-full border border-white/10 bg-black/55 opacity-0 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-700 ease-out-expo group-data-[scrolled=true]/header:scale-100 group-data-[scrolled=true]/header:opacity-100"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-12 -bottom-px -z-10 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition-opacity duration-700 group-data-[scrolled=true]/header:opacity-70"
          />

          <a
            href="#"
            aria-label={`${SCHOOL.name} — início`}
            onClick={(e) => {
              e.preventDefault();
              const lenis = getLenis();
              if (lenis) lenis.scrollTo(0, { duration: 1.4 });
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group/logo flex items-center gap-3"
          >
            <span data-logo className="block">
              <Image
                src="/brand/yume-logo.webp"
                alt=""
                width={1474}
                height={1474}
                preload
                sizes="48px"
                className="h-11 w-auto transition-transform duration-700 ease-out-expo group-hover/logo:rotate-[12deg] group-hover/logo:scale-110 sm:h-12"
              />
            </span>
            <span className="hidden flex-col leading-none sm:flex" data-nav-item>
              <span className="text-[0.95rem] font-semibold tracking-[0.18em] text-white">YUME</span>
              <span className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white/50">
                Escola de Lutas
              </span>
            </span>
          </a>

          <DesktopNav activeId={activeId} />

          <div className="flex items-center gap-3">
            <div data-cta className="hidden lg:block">
              <CtaButton href={CTA.href}>{CTA.label}</CtaButton>
            </div>

            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md transition-colors hover:bg-white/10 lg:hidden"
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
