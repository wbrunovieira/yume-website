"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { CTA, MODALITIES } from "@/lib/nav";
import { CtaButton } from "@/components/header/cta-button";
import { scrollToHref } from "@/components/header/scroll-to";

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
        const words = gsap.utils.toArray<HTMLElement>("[data-word]");
        gsap.set(words.slice(1), { yPercent: 115 });

        /* 1 — Load sequence: one orchestrated moment. */
        gsap
          .timeline({ defaults: { ease: "power4.out" }, delay: 0.55 })
          .from("[data-glyph]", { scale: 1.18, opacity: 0, filter: "blur(18px)", duration: 1.8, ease: "power3.out" }, 0)
          .from("[data-ring]", { scale: 0.86, opacity: 0, duration: 1.6, ease: "power3.out" }, 0.1)
          .from("[data-tag]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.9 }, 0.15)
          .from("[data-line]", { yPercent: 112, rotate: 3, duration: 1.25, stagger: 0.11 }, 0.2)
          .from("[data-sub]", { y: 28, opacity: 0, filter: "blur(8px)", duration: 1.1 }, 0.75)
          .from("[data-action]", { y: 24, opacity: 0, filter: "blur(6px)", duration: 0.95, stagger: 0.1 }, 0.9)
          .from("[data-chip]", { y: 14, opacity: 0, duration: 0.9 }, 1.15)
          .from("[data-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "power3.inOut" }, 0.9)
          .from("[data-fact]", { y: 20, opacity: 0, duration: 0.9, stagger: 0.09 }, 1.2);

        /* 2 — The modality word rolls through everything the school teaches. */
        const roll = gsap.timeline({ repeat: -1, delay: 2.6 });
        words.forEach((word, i) => {
          const next = words[(i + 1) % words.length];
          roll
            .to(word, { yPercent: -115, duration: 0.85, ease: "power4.inOut" }, `+=1.5`)
            .fromTo(
              next,
              { yPercent: 115 },
              { yPercent: 0, duration: 0.85, ease: "power4.inOut", immediateRender: false },
              "<",
            );
        });

        /* 3 — Scroll: copy lifts away, the glyph drifts slower (depth). */
        gsap.to("[data-copy]", {
          yPercent: -14,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 35%", scrub: true },
        });
        gsap.to("[data-glyph-scroll]", {
          yPercent: 22,
          scale: 1.08,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      /* 4 — Pointer parallax on devices with a real cursor. */
      mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const gx = gsap.quickTo("[data-glyph-pointer]", "x", { duration: 1.2, ease: "power3.out" });
        const gy = gsap.quickTo("[data-glyph-pointer]", "y", { duration: 1.2, ease: "power3.out" });
        const rx = gsap.quickTo("[data-ring]", "x", { duration: 1.6, ease: "power3.out" });
        const ry = gsap.quickTo("[data-ring]", "y", { duration: 1.6, ease: "power3.out" });
        const el = root.current!;
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          gx(nx * -36);
          gy(ny * -28);
          rx(nx * 18);
          ry(ny * 14);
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
      {/* ——— Visual: 夢 (yume, "dream") inside the logo's ring ——— */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[22vw] top-[13vh] -z-10 sm:-right-[10vw] lg:-right-[3vw] lg:top-1/2 lg:-translate-y-[52%]"
      >
        <div data-glyph-scroll>
          <div className="relative grid size-[min(120vw,34rem)] place-items-center lg:size-[min(44vw,78vh,44rem)]">
            <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(250,7,9,0.34),transparent_66%)] blur-2xl" />
            <div data-ring className="absolute inset-0">
              <div className="island-border" />
              <div className="absolute inset-[5%] rounded-full ring-1 ring-white/[0.05]" />
            </div>
            <div data-glyph-pointer>
              <div
                data-glyph
                className="bg-[linear-gradient(180deg,rgba(255,60,48,0.6)_0%,rgba(250,7,9,0.36)_50%,rgba(250,7,9,0.14)_100%)] bg-clip-text font-jp text-[min(70vw,20rem)] leading-none text-transparent lg:text-[min(27vw,50vh,27rem)]"
              >
                夢
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Keeps the headline readable where it overlaps the glyph. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,7,7,0.9)_0%,rgba(7,7,7,0.55)_45%,transparent_75%)] max-lg:bg-[linear-gradient(180deg,rgba(7,7,7,0.2)_0%,rgba(7,7,7,0.78)_55%,rgba(7,7,7,0.9)_100%)]"
      />

      {/* ——— Copy ——— */}
      <div data-copy className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-center">
        <p
          data-tag
          className="inline-flex w-max items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
        >
          <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
          Escola de lutas em Novo Osasco
        </p>

        <h1 className="mt-6 font-display text-hero font-extrabold uppercase italic leading-[0.84] tracking-[-0.01em] sm:mt-6">
          <span className="sr-only">
            Treine {MODALITIES.slice(0, -1).join(", ")} e {MODALITIES.at(-1)} na Yume.
          </span>
          <span aria-hidden className="block">
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left text-white">
                Treine
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left">
                <span className="relative grid overflow-hidden pr-[0.12em]">
                  {MODALITIES.map((word) => (
                    <span
                      key={word}
                      data-word
                      className="col-start-1 row-start-1 w-max whitespace-nowrap bg-[linear-gradient(180deg,#ff4a3d_0%,#fa0709_45%,#b00400_100%)] bg-clip-text pr-[0.08em] text-transparent"
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em] pr-[0.12em]">
              <span data-line className="block origin-left text-white">
                na Yume.
              </span>
            </span>
          </span>
        </h1>

        <p data-sub className="mt-6 max-w-[34rem] text-lead leading-relaxed text-white/70 sm:mt-7">
          Disciplina, evolução e transformação através das artes marciais. Turmas para crianças e
          adultos, do primeiro treino à competição.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
          <div data-action>
            <CtaButton href={CTA.href} size="lg" className="w-full sm:w-auto">
              Agendar aula experimental
            </CtaButton>
          </div>
          <div data-action>
            <a
              href="#modalidades"
              onClick={(e) => {
                if (scrollToHref("#modalidades")) e.preventDefault();
              }}
              className="group inline-flex h-14 w-full items-center justify-between gap-4 rounded-full bg-white/[0.04] pl-7 pr-2 text-lg font-medium text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/15 transition-[background-color,box-shadow,scale] duration-500 ease-fluid hover:bg-white/[0.08] hover:ring-white/30 active:scale-[0.98] sm:w-auto"
            >
              Ver modalidades
              <span className="grid size-10 place-items-center rounded-full bg-white/[0.07] ring-1 ring-white/10 transition-transform duration-500 ease-fluid group-hover:translate-y-0.5">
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

      {/* Meaning of the name, anchored to the glyph on large screens. */}
      <p
        data-chip
        className="absolute bottom-[10.5rem] right-12 hidden items-center gap-3 rounded-full bg-black/40 py-2 pl-2 pr-5 text-sm text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10 backdrop-blur-md lg:inline-flex"
      >
        <span className="grid size-9 place-items-center rounded-full bg-brand-strong font-jp text-lg leading-none text-white">
          夢
        </span>
        <span>
          <span className="font-medium text-white">Yume</span> significa sonho em japonês
        </span>
      </p>

      {/* ——— Facts ——— */}
      <div data-copy className="mx-auto mt-10 w-full max-w-[88rem] pb-7 sm:pb-8">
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
