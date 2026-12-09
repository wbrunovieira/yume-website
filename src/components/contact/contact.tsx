"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { CTA, NAV_LINKS, SCHOOL, STUDENT_AREA } from "@/lib/nav";
import { SITE } from "@/lib/site";
import { CtaButton } from "@/components/header/cta-button";
import { scrollToHref } from "@/components/header/scroll-to";
import { WBSignature } from "@/components/wb-signature";
import { SectionSketch } from "@/components/section-sketch";
import { LogoSketch } from "@/components/hero/logo-sketch";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapsQuery)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapsQuery)}&z=16&output=embed`;

/* Universal links: on a phone they open the installed app, otherwise the website. */
const GOOGLE_MAPS_DIR = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SCHOOL.mapsQuery)}`;
const WAZE_URL = `https://waze.com/ul?q=${encodeURIComponent(SCHOOL.mapsQuery)}&navigate=yes`;

function GoogleMapsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <defs>
        <clipPath id="gmaps-pin">
          <path d="M12 1.5a7.5 7.5 0 0 0-7.5 7.5c0 5.6 7.5 13.5 7.5 13.5s7.5-7.9 7.5-13.5A7.5 7.5 0 0 0 12 1.5Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#gmaps-pin)">
        <rect width="24" height="24" fill="#34A853" />
        <path d="M0 0h12v9L4 18H0Z" fill="#4285F4" />
        <path d="M12 0h12v9H12Z" fill="#EA4335" />
        <path d="M0 24V14l12-5v15Z" fill="#FBBC04" />
      </g>
      <circle cx="12" cy="9" r="2.8" fill="#fff" />
    </svg>
  );
}

function WazeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <path
        d="M12.5 3c4.4 0 7.5 3 7.5 6.9 0 4-3.3 6.9-7.5 6.9-.9 0-1.8-.1-2.6-.4-1 .2-2.4.1-3.8-.5.9-.6 1.3-1.3 1.3-2.1C6 12.9 5 11.5 5 9.9 5 6 8.1 3 12.5 3Z"
        fill="#fff"
        stroke="#000"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="10.3" cy="9" r="0.95" />
      <circle cx="14.9" cy="9" r="0.95" />
      <path d="M9.8 11.6c.9 1.5 4.7 1.5 5.6 0" fill="none" stroke="#000" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="9" cy="19.3" r="1.9" />
      <circle cx="16" cy="19.3" r="1.9" />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const CHANNELS = [
  {
    label: "Endereço",
    value: `${SITE.address.street}`,
    detail: `${SITE.address.district}, ${SITE.address.city} - ${SITE.address.region} · CEP ${SITE.address.postalCode.replace("-", "\u2011")}`,
    action: "Como chegar",
    href: MAPS_URL,
    icon: (
      <>
        <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    value: SCHOOL.phoneDisplay,
    detail: "Tire dúvidas e agende seu treino experimental.",
    action: "Abrir conversa",
    href: CTA.href,
    icon: (
      <>
        <path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 19L4 20Z" />
        <path d="M9.5 9.5c0 2.5 2.5 5 5 5" />
      </>
    ),
  },
  {
    label: "Instagram",
    value: SCHOOL.instagram,
    detail: "Acompanhe os treinos, graduações e novidades.",
    action: "Ver perfil",
    href: SCHOOL.instagramUrl,
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M16.8 7.2h.01" />
      </>
    ),
  },
];

export function Contact() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* Closing call: the panel scales up into place as it scrolls in. */
        gsap.fromTo(
          "[data-cta-panel]",
          { scale: 0.92, borderRadius: "3.5rem" },
          {
            scale: 1,
            borderRadius: "2rem",
            ease: "none",
            scrollTrigger: { trigger: "[data-cta-panel]", start: "top bottom", end: "top 30%", scrub: 0.6 },
          },
        );
        const big = SplitText.create("[data-cta-heading]", { type: "lines", mask: "lines" });
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-cta-panel]", start: "top 65%", once: true },
          })
          .from("[data-cta-eyebrow]", { y: 16, opacity: 0, duration: 0.8 })
          .from(big.lines, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05)
          .from("[data-cta-sub]", { y: 24, opacity: 0, filter: "blur(8px)", duration: 1, stagger: 0.1 }, 0.4);

        gsap.fromTo(
          "[data-cta-glyph]",
          { yPercent: 12, rotate: -8 },
          {
            yPercent: -12,
            rotate: 6,
            ease: "none",
            scrollTrigger: { trigger: "[data-cta-panel]", start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        /* Contact block */
        const heading = SplitText.create("[data-heading]", { type: "lines", mask: "lines" });
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-head]", start: "top 78%", once: true },
          })
          .from("[data-eyebrow]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.8 })
          .from(heading.lines, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05);

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-channels]", start: "top 82%", once: true },
          })
          .from("[data-channel-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut", stagger: 0.1 })
          .from("[data-channel]", { y: 28, opacity: 0, filter: "blur(8px)", duration: 1, stagger: 0.1 }, 0.15)
          .from("[data-map]", { y: 48, opacity: 0, filter: "blur(10px)", duration: 1.3 }, 0.1);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      {/* ——— Closing call ——— */}
      <section aria-labelledby="cta-title" className="px-3 sm:px-5">
        <div
          data-cta-panel
          className="relative isolate mx-auto max-w-[96rem] overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#e80f09_0%,#a30400_55%,#3d0100_100%)] px-6 py-20 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] sm:px-12 sm:py-28 lg:px-20 lg:py-36"
        >
          <div
            data-cta-glyph
            aria-hidden
            className="pointer-events-none absolute -right-[14%] top-1/2 -z-10 size-[min(95vw,48rem)] -translate-y-1/2 opacity-30 mix-blend-overlay"
          >
            <LogoSketch className="size-full" />
          </div>
          <p data-cta-eyebrow className="text-eyebrow font-medium text-white/85">
            Venha para o tatame
          </p>
          <h2
            id="cta-title"
            data-cta-heading
            className="mt-5 max-w-[14ch] font-display text-[clamp(3rem,1.4rem+7vw,8.5rem)] font-extrabold uppercase italic leading-[0.86] text-white"
          >
            Sua evolução pode começar com um treino.
          </h2>
          <p data-cta-sub className="mt-8 max-w-[32rem] text-lead leading-relaxed text-white/90">
            Agende um treino experimental e descubra como as artes marciais podem transformar sua
            rotina.
          </p>
          <div data-cta-sub className="mt-10">
            <a
              href={CTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-lg font-semibold text-black shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] transition-[scale] duration-500 ease-fluid active:scale-[0.98]"
            >
              Agendar meu treino
              <span className="grid size-11 place-items-center rounded-full bg-black text-white transition-[translate,scale,background-color] duration-500 ease-fluid group-hover:translate-x-0.5 group-hover:scale-105 group-hover:bg-brand-strong">
                <svg viewBox="0 0 16 16" className="size-4" {...stroke} strokeWidth={1.4} aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ——— Contact ——— */}
      <section id="contato" className="relative isolate px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
        <SectionSketch side="left" />
        <div className="mx-auto max-w-[88rem]">
          <div data-head>
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Contato
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] text-white"
            >
              Estamos em Novo Osasco.
            </h2>
          </div>

          <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-16">
            <ul data-channels className="lg:col-span-5">
              {CHANNELS.map((c) => (
                <li key={c.label} className="relative">
                  <span data-channel-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/15" />
                  <a
                    data-channel
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/ch grid grid-cols-[3rem_1fr_auto] items-start gap-5 py-7"
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-white/[0.05] text-brand ring-1 ring-white/12 transition-[background-color,color] duration-500 ease-fluid group-hover/ch:bg-brand-strong group-hover/ch:text-white">
                      <svg viewBox="0 0 24 24" className="size-6" {...stroke} aria-hidden>
                        {c.icon}
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] font-medium text-white/50">{c.label}</span>
                      <span className="mt-1 block text-xl font-medium text-white">{c.value}</span>
                      <span className="mt-1 block leading-relaxed text-white/60">{c.detail}</span>
                    </span>
                    <span className="mt-1 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-white/75 transition-[color,translate] duration-500 ease-fluid group-hover/ch:translate-x-1 group-hover/ch:text-white max-sm:col-start-2">
                      {c.action}
                      <svg viewBox="0 0 16 16" className="size-4" {...stroke} aria-hidden>
                        <path d="M5 11 11 5M6 5h5v5" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
              <li aria-hidden className="h-px bg-white/15" />
            </ul>

            <div data-map className="lg:col-span-7">
              <div className="rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10">
                <div className="relative overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#0d0d0d] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] lg:h-full">
                  {/* Route buttons: a bar above the map on phones, floating over it from sm up. */}
                  <div className="relative z-10 grid grid-cols-2 gap-2.5 p-3 sm:absolute sm:right-4 sm:top-4 sm:flex sm:p-0">
                    <a
                      href={GOOGLE_MAPS_DIR}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abrir rota no Google Maps"
                      className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full max-sm:px-3 max-sm:text-[0.9375rem] bg-white py-2 pl-3.5 pr-5 font-semibold text-[#1f1f1f] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.8)] ring-1 ring-black/10 transition-[scale,translate] duration-500 ease-fluid hover:-translate-y-0.5 active:scale-[0.97]"
                    >
                      <GoogleMapsIcon />
                      Google Maps
                    </a>
                    <a
                      href={WAZE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Abrir rota no Waze"
                      className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full max-sm:px-3 max-sm:text-[0.9375rem] bg-[#33ccff] py-2 pl-3.5 pr-5 font-semibold text-black shadow-[0_12px_30px_-12px_rgba(0,0,0,0.8)] ring-1 ring-black/10 transition-[scale,translate] duration-500 ease-fluid hover:-translate-y-0.5 active:scale-[0.97]"
                    >
                      <WazeIcon />
                      Waze
                    </a>
                  </div>
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[30rem]">
                  <iframe
                    title="Mapa: Yume Escola de Lutas em Novo Osasco"
                    src={MAPS_EMBED}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.35)_contrast(0.95)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Footer ——— */}
      <footer className="border-t border-white/10 px-5 pb-10 pt-14 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <a
            href="#inicio"
            onClick={(e) => {
              if (scrollToHref("#inicio")) e.preventDefault();
            }}
            className="flex items-center gap-4"
          >
            <Image src="/brand/yume-logo.webp" alt="" width={1474} height={1474} sizes="64px" className="size-16" />
            <span className="leading-tight">
              <span className="block font-display text-2xl font-bold uppercase italic text-white">{SCHOOL.name}</span>
              <span className="block text-[0.9375rem] text-white/50">Disciplina, evolução e transformação.</span>
            </span>
          </a>

          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-nav font-medium text-white/70">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      if (scrollToHref(l.href)) e.preventDefault();
                    }}
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={STUDENT_AREA.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-white">
                  {STUDENT_AREA.label}
                </a>
              </li>
            </ul>
          </nav>

          <CtaButton href={CTA.href}>{CTA.label}</CtaButton>
        </div>
        <div className="mx-auto mt-12 flex max-w-[88rem] flex-col items-center gap-6 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-white/50">© {SCHOOL.name}. Todos os direitos reservados.</p>
          <WBSignature className="text-white/80" />
        </div>
      </footer>
    </div>
  );
}
