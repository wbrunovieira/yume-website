"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CTA, MODALITIES } from "@/lib/nav";
import { CtaButton } from "@/components/header/cta-button";
import { scrollToHref } from "@/components/header/scroll-to";
import { LogoSketch } from "./logo-sketch";
import { GoogleG } from "@/components/reviews/reviews";
import { GOOGLE_RATING } from "@/lib/reviews";

const FACTS = [
  { title: "5 modalidades", text: "Jiu-Jitsu, Muay Thai, MMA, Taekwondo e Hapkido" },
  { title: "Do infantil ao adulto", text: "Turmas kids, adulto e competição" },
  { title: "Coletivas e particulares", text: "Em Novo Osasco, Osasco/SP" },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* 1 — Load sequence: one orchestrated moment. */
        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.55 })
          .from("[data-photo]", { scale: 1.12, opacity: 0, duration: 2.2, ease: "power3.out" }, 0)
          .from("[data-glyph]", { scale: 0.94, rotate: -6, duration: 3.2, ease: "power2.out" }, 0.2)
          .from("[data-sketch]", { drawSVG: "0%", duration: 2.8, ease: "power2.inOut", stagger: 0.12 }, 0.2)
          .from("[data-tag]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.9, stagger: 0.12 }, 0.15)
          .from("[data-line]", { yPercent: 112, rotate: 3, duration: 1.25, stagger: 0.11 }, 0.2)
          .from("[data-sub]", { y: 28, opacity: 0, filter: "blur(8px)", duration: 1.1 }, 0.75)
          .from("[data-action]", { y: 24, opacity: 0, filter: "blur(6px)", duration: 0.95, stagger: 0.1 }, 0.9)
          .from("[data-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "power3.inOut" }, 0.9)
          .from("[data-fact]", { y: 20, opacity: 0, duration: 0.9, stagger: 0.09 }, 1.2);

        /* 2 — The modality is typed, held, erased and replaced, like a live caret. */
        const words = gsap.utils.toArray<HTMLElement>("[data-word]");
        const caret = root.current!.querySelector<HTMLElement>("[data-caret]")!;
        const charsOf = (w: HTMLElement) => Array.from(w.querySelectorAll<HTMLElement>("[data-char]"));
        const place = (char?: HTMLElement) => {
          const pad = char ? parseFloat(getComputedStyle(char).paddingRight) : 0;
          gsap.set(caret, { x: char ? char.offsetLeft + char.offsetWidth - pad : 0 });
        };

        gsap.set(words, { opacity: 1 });
        words.slice(1).forEach((w) => gsap.set(charsOf(w), { opacity: 0 }));

        const typer = gsap.timeline({ repeat: -1, delay: 2.2 });
        let t = 0;
        typer.call(() => {
          place(charsOf(words[0]).at(-1));
          gsap.set(caret, { opacity: 1 });
        }, undefined, t);
        words.forEach((word, i) => {
          const current = charsOf(word);
          const next = charsOf(words[(i + 1) % words.length]);
          t += 2.6; // hold the finished word
          for (let k = current.length - 1; k >= 0; k--) {
            typer.call(() => {
              current[k].style.opacity = "0";
              place(current[k - 1]);
            }, undefined, t);
            t += 0.07;
          }
          t += 0.45;
          next.forEach((char) => {
            typer.call(() => {
              char.style.opacity = "1";
              place(char);
            }, undefined, t);
            t += 0.16;
          });
        });
        typer.to({}, { duration: 0.01 }, t);

        /* 3 — Scroll: copy lifts away, photo and logo outline drift slower (depth). */
        gsap.to("[data-copy]", {
          yPercent: -14,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 35%", scrub: true },
        });
        gsap.to("[data-photo-scroll]", {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-glyph-scroll]", {
          yPercent: 18,
          rotate: 10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      /* 4 — Pointer parallax on devices with a real cursor. */
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const gx = gsap.quickTo("[data-glyph-pointer]", "x", { duration: 1.2, ease: "power3.out" });
        const gy = gsap.quickTo("[data-glyph-pointer]", "y", { duration: 1.2, ease: "power3.out" });
        const el = root.current!;
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          gx(nx * -30);
          gy(ny * -22);
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
      });

      return () => ScrollTrigger.refresh();
    },
    { scope: root },
  );

  return (
    <section
      id="inicio"
      ref={root}
      className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden px-5 pt-28 sm:px-8 sm:pt-32 lg:px-12"
    >
      {/* ——— Photo (from the school's current site) ——— */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <div data-photo-scroll className="absolute inset-x-0 bottom-[22%] top-0 sm:bottom-0 sm:left-auto sm:w-full lg:w-[82%]">
          <Image
            data-photo
            src="/hero/tatame.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 82vw, 100vw"
            className="object-cover object-[60%_30%] sm:object-[58%_center] lg:object-center"
          />
        </div>
        {/* Legibility + blend into the page: left fade, top/bottom fades, red wash. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#070707_0%,rgba(7,7,7,0.94)_22%,rgba(7,7,7,0.55)_48%,rgba(7,7,7,0.15)_72%,rgba(7,7,7,0.35)_100%)] sm:max-lg:bg-[linear-gradient(180deg,rgba(7,7,7,0.72)_0%,rgba(7,7,7,0.6)_35%,rgba(7,7,7,0.86)_70%,#070707_100%)] max-sm:bg-[linear-gradient(180deg,rgba(7,7,7,0.35)_0%,rgba(7,7,7,0.05)_22%,rgba(7,7,7,0.25)_38%,rgba(7,7,7,0.85)_56%,#070707_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#070707] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#070707]/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_78%_30%,rgba(250,7,9,0.16),transparent_70%)] mix-blend-screen" />
      </div>

      {/* ——— Logo outline: a faint sketch of the mark that draws itself on load ——— */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[38vw] top-[6vh] -z-10 max-sm:hidden sm:-right-[18vw] lg:-right-[6vw] lg:top-1/2 lg:-translate-y-1/2"
      >
        <div data-glyph-scroll>
          <div data-glyph-pointer>
            <div data-glyph className="size-[min(125vw,36rem)] opacity-[0.18] lg:size-[min(52vw,92vh,54rem)] lg:opacity-[0.24]">
              <LogoSketch className="size-full" />
            </div>
          </div>
        </div>
      </div>

      {/* ——— Copy ——— */}
      <div data-copy className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-end pb-12 sm:justify-center sm:pb-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <p
            data-tag
            className="hidden w-max items-center gap-2.5 rounded-full sm:inline-flex bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
          >
            <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
            Yume Escola de Lutas · Novo Osasco
          </p>
          <a
            data-tag
            href="#avaliacoes"
            onClick={(e) => {
              if (scrollToHref("#avaliacoes")) e.preventDefault();
            }}
            className="inline-flex w-max items-center gap-2 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10 transition-[background-color] duration-500 ease-fluid hover:bg-white/[0.12]"
          >
            <GoogleG className="size-3.5" />
            <svg viewBox="0 0 20 20" className="size-3.5 text-[#fbbc05]" fill="currentColor" aria-hidden>
              <path d="M10 1.6 12.6 7l5.9.8-4.3 4.1 1 5.8L10 14.9l-5.2 2.8 1-5.8L1.5 7.8 7.4 7 10 1.6Z" />
            </svg>
            {GOOGLE_RATING.value} no Google
            <span className="text-white/60">· {GOOGLE_RATING.count} avaliações</span>
          </a>
        </div>

        <h1
          aria-label={`Treine ${MODALITIES.slice(0, -1).join(", ")} e ${MODALITIES.at(-1)} em Osasco`}
          className="mt-6 font-display text-hero max-sm:text-[min(20.5vw,13vh)] font-extrabold uppercase italic leading-[0.84] tracking-[-0.01em] sm:mt-6">
          <span className="block">
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left text-white">
                Treine<span className="sr-only"> </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left">
                <span className="relative grid pr-[0.12em]">
                  {MODALITIES.map((word, i) => (
                    <span
                      key={word}
                      data-word
                      className={`col-start-1 row-start-1 w-max whitespace-nowrap ${i ? "opacity-0" : ""}`}
                    >
                      {Array.from(word).map((char, j) => (
                        <span
                          key={j}
                          data-char
                          className="-mx-[0.1em] inline-block bg-[linear-gradient(180deg,#ff4a3d_0%,#fa0709_45%,#b00400_100%)] bg-clip-text px-[0.1em] text-transparent"
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                      {/* Separator for crawlers and copy/paste; the words are stacked visually. */}
                      <span className="sr-only">{i < MODALITIES.length - 1 ? ", " : " "}</span>
                    </span>
                  ))}
                  <span
                    data-caret
                    aria-hidden
                    className="caret-blink pointer-events-none absolute left-[0.06em] top-[0.09em] h-[0.7em] w-[0.05em] -skew-x-[9deg] rounded-full bg-brand opacity-0 shadow-[0_0_18px_rgba(250,7,9,0.9)]"
                  />
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left text-white">
                em Osasco.
              </span>
            </span>
          </span>
        </h1>

        <p data-sub className="mt-5 max-w-[34rem] text-lead sm:mt-7 leading-relaxed text-white/70">
          Aulas para crianças e adultos em Novo Osasco, do primeiro treino à competição.
          <span className="hidden sm:inline">
            {" "}
            Disciplina, evolução e transformação através das artes marciais.
          </span>
        </p>

        <div className="mt-8 flex flex-col gap-1 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
          <div data-action>
            <CtaButton href={CTA.href} size="lg" className="w-full sm:w-auto">
              Agendar aula experimental
            </CtaButton>
          </div>
          <div data-action>
            <a
              href="#turmas"
              onClick={(e) => {
                if (scrollToHref("#turmas")) e.preventDefault();
              }}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-base font-medium text-white/75 sm:h-14 sm:justify-between sm:gap-4 sm:bg-white/[0.04] sm:pl-7 sm:pr-2 sm:text-lg sm:text-white/90 sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] sm:ring-1 sm:ring-white/15 transition-[background-color,box-shadow,scale,color] duration-500 ease-fluid hover:text-white sm:hover:bg-white/[0.08] sm:hover:ring-white/30 active:scale-[0.98] sm:w-auto"
            >
              Ver turmas
              <span className="grid size-7 place-items-center rounded-full sm:size-10 sm:bg-white/[0.07] sm:ring-1 sm:ring-white/10 transition-transform duration-500 ease-fluid group-hover:translate-y-0.5">
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ——— Facts ——— */}
      <div data-copy className="mx-auto mt-10 hidden w-full max-w-[88rem] pb-8 sm:block">
        <span
          data-rule
          aria-hidden
          className="block h-px w-full bg-gradient-to-r from-white/30 via-white/10 to-transparent"
        />
        <ul className="grid gap-x-10 gap-y-5 pt-6 sm:grid-cols-3 sm:pt-7">
          {FACTS.map((fact) => (
            <li key={fact.title} data-fact>
              <p className="font-display text-2xl font-bold uppercase italic leading-none tracking-[0.02em] text-white sm:text-[1.75rem]">
                {fact.title}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-white/55 sm:mt-2 sm:text-[0.9375rem]">{fact.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
