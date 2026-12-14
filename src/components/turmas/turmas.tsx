"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { TURMA_EVENT, TURMAS, type Turma, type TurmaChoice } from "@/lib/modalities";
import { scrollToHref } from "@/components/header/scroll-to";

const withPhoto = TURMAS.filter((t) => t.photo);
const withoutPhoto = TURMAS.filter((t) => !t.photo);

function pick(turma: Turma) {
  window.dispatchEvent(
    new CustomEvent<TurmaChoice>(TURMA_EVENT, { detail: { slug: turma.slug, audience: turma.audience } }),
  );
  if (!scrollToHref("#agendar")) document.getElementById("agendar")?.scrollIntoView();
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-10 shrink-0 ${className} place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-[background-color,translate,scale] duration-500 ease-fluid group-hover/card:translate-x-1 group-hover/card:scale-105 group-hover/card:bg-brand-strong`}>
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

/** Second line of the title, so "Jiu-Jitsu Adulto" and "Jiu-Jitsu Kids" read as different classes. */
function Audience({ children }: { children: string | null }) {
  if (!children) return null;
  return (
    <span className="block bg-[linear-gradient(180deg,#ff4a3d_0%,#fa0709_45%,#c40500_100%)] bg-clip-text pr-[0.1em] text-transparent">
      {children}
    </span>
  );
}

export function Turmas() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heading = SplitText.create("[data-heading]", { type: "lines", mask: "lines" });
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-head]", start: "top 78%", once: true },
          })
          .from("[data-eyebrow]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.8 })
          .from(heading.lines, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05)
          .from("[data-intro]", { y: 24, opacity: 0, filter: "blur(8px)", duration: 1 }, 0.35);

        /* Cards arrive in rows as they enter the viewport. */
        gsap.set("[data-card]", { y: 56, opacity: 0 });
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { y: 0, opacity: 1, duration: 1.1, ease: "power4.out", stagger: 0.09, overwrite: true }),
        });

        /* Photo cards: each image drifts inside its frame. */
        gsap.utils.toArray<HTMLElement>("[data-card-photo]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="turmas" ref={root} className="relative overflow-x-clip px-5 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[88rem]">
        <div data-head className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Conheça nossas turmas
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] text-white"
            >
              Nossas turmas.
            </h2>
          </div>
          <p data-intro className="max-w-[28rem] text-lead leading-relaxed text-white/65 lg:col-span-5 lg:pb-3">
            Escolha a turma que mais combina com seus objetivos. Ao tocar, ela já vai selecionada
            para o agendamento.
          </p>
        </div>

        {/* ——— Classes with a photo ——— */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-20 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {withPhoto.map((t) => (
            <li key={`${t.slug}-${t.audience}`} data-card className="w-[78%] shrink-0 snap-start sm:w-auto last:sm:max-lg:col-span-2">
              <button
                type="button"
                onClick={() => pick(t)}
                className="group/card block w-full rounded-[2rem] bg-white/[0.04] p-1.5 text-left ring-1 ring-white/10 transition-[box-shadow,scale] duration-700 ease-fluid hover:ring-white/25 active:scale-[0.985]"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <span data-card-photo className="absolute -inset-y-[8%] inset-x-0 block">
                    <Image
                      src={t.photo!.src}
                      alt={t.photo!.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 80vw"
                      className="object-cover grayscale-[0.55] transition-[filter,scale] duration-[900ms] ease-fluid group-hover/card:scale-[1.04] group-hover/card:grayscale-0"
                    />
                  </span>
                  <span className="absolute inset-0 bg-[linear-gradient(200deg,rgba(250,7,9,0.22),transparent_45%),linear-gradient(to_top,rgba(7,7,7,0.92)_8%,transparent_60%)]" />
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5 sm:gap-4">
                    <span>
                      <span className="block font-display text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] font-extrabold uppercase italic leading-[0.9] text-white">
                        {t.modality}
                        <Audience>{t.audience}</Audience>
                      </span>
                      <span className="mt-3 block text-[0.9375rem] font-medium text-white/75">Agendar treino</span>
                    </span>
                    <Arrow />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* ——— The other classes ——— */}
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-5 lg:grid-cols-3">
          {withoutPhoto.map((t) => (
            <li key={`${t.slug}-${t.audience}`} data-card>
              <button
                type="button"
                onClick={() => pick(t)}
                className="group/card block h-full w-full rounded-[1.5rem] bg-white/[0.04] p-1 text-left ring-1 ring-white/10 transition-[box-shadow,scale] duration-700 ease-fluid hover:ring-white/25 active:scale-[0.985] sm:rounded-[2rem] sm:p-1.5"
              >
                <span className="relative flex h-full min-h-36 sm:min-h-44 flex-col justify-end gap-8 overflow-hidden rounded-[calc(1.5rem-0.25rem)] bg-[#0d0d0d] p-4 sm:rounded-[calc(2rem-0.375rem)] sm:p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(250,7,9,0.28),transparent)] opacity-0 transition-opacity duration-700 ease-fluid group-hover/card:opacity-100"
                  />
                  <span className="flex max-sm:static sm:relative items-end justify-between gap-4">
                    <span>
                      <span className="block font-display text-[clamp(1.6rem,1rem+2.6vw,3.25rem)] font-extrabold uppercase italic leading-[0.9] text-white">
                        {t.modality}
                        <Audience>{t.audience}</Audience>
                      </span>
                      <span className="mt-3 hidden text-[0.9375rem] font-medium text-white/60 sm:block">Agendar treino</span>
                    </span>
                    <Arrow className="max-sm:absolute max-sm:right-3 max-sm:top-3 max-sm:size-8" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
