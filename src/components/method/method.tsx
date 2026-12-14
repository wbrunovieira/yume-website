"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/* Copy source: the "Nossa metodologia" block of the client's current site. */
const STEPS = [
  {
    title: "Ensino progressivo",
    text: "Aprendizado estruturado do básico ao avançado, respeitando o ritmo de cada aluno.",
  },
  {
    title: "Técnica e base",
    text: "Desenvolvimento de posições, movimentação, defesa, controle, finalizações e disciplina.",
  },
  {
    title: "Evolução contínua",
    text: "Acompanhamento constante para fortalecer a evolução técnica, física e mental.",
  },
];

export function Method() {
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

        /* Photo: unmasks from the bottom, then drifts with the scroll. */
        gsap.fromTo(
          "[data-frame]",
          { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 2rem)",
            duration: 1.5,
            ease: "power4.inOut",
            scrollTrigger: { trigger: "[data-frame]", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          "[data-photo]",
          { yPercent: -7, scale: 1.12 },
          {
            yPercent: 7,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: "[data-frame]", start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        /* Steps: the red line travels down as each step arrives. */
        gsap.fromTo(
          "[data-line]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.from(step, {
            x: 32,
            opacity: 0,
            filter: "blur(8px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 82%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="metodologia" ref={root} className="relative overflow-x-clip px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <div data-head className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Nossa metodologia
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] text-white"
            >
              Um caminho seguro para evoluir.
            </h2>
          </div>
          <p data-intro className="max-w-[26rem] text-lead leading-relaxed text-white/65 lg:col-span-4 lg:pb-3">
            Construímos uma base sólida e acompanhamos cada etapa do desenvolvimento técnico,
            físico e mental.
          </p>
        </div>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Photo */}
          <figure className="lg:col-span-7">
            <div data-frame className="rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                <div data-photo className="absolute inset-0">
                  <Image
                    src="/about/equipe.jpg"
                    alt="Alunos e professores da Yume reunidos no tatame"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(250,7,9,0.18),transparent_45%),linear-gradient(to_top,rgba(7,7,7,0.75),transparent_55%)]" />
                <figcaption className="absolute bottom-5 left-6 right-6 font-display text-2xl font-bold uppercase italic leading-none text-white sm:text-3xl">
                  A turma reunida no tatame da Yume
                </figcaption>
              </div>
            </div>
          </figure>

          {/* Steps */}
          <div data-steps className="relative lg:col-span-5">
            <span aria-hidden className="absolute bottom-3 left-[1.6875rem] top-3 w-px bg-white/12" />
            <span
              data-line
              aria-hidden
              className="absolute bottom-3 left-[1.6875rem] top-3 w-px origin-top bg-gradient-to-b from-brand via-brand to-[#ff6a5e] shadow-[0_0_14px_1px_rgba(250,7,9,0.7)]"
            />
            <ol className="flex flex-col gap-12">
              {STEPS.map((s, i) => (
                <li key={s.title} data-step className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 sm:gap-5">
                  <span className="grid size-14 place-items-center rounded-full bg-[#0d0d0d] font-display text-2xl font-extrabold italic text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-brand/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-[2rem] font-extrabold uppercase italic leading-none text-balance text-white sm:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[26rem] leading-relaxed text-white/60">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
