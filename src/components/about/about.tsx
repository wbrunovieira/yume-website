"use client";

import { useRef } from "react";
import { SectionSketch } from "@/components/section-sketch";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/* Copy source: the "Sobre" and "Diferenciais" blocks of the client's current site. */
const VALUES = ["Disciplina", "Evolução", "Transformação"];

const COMMITMENTS = [
  "Ensino progressivo, do básico ao avançado",
  "Acompanhamento individual durante os treinos",
  "Desenvolvimento técnico, físico e mental",
  "Turmas para diferentes idades e objetivos",
];

const PILLARS = [
  {
    title: "Técnica",
    text: "Fundamentos, posições, defesas e finalizações ensinados de forma progressiva.",
    icon: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />,
  },
  {
    title: "Disciplina",
    text: "Foco, respeito, constância e autocontrole dentro e fora do tatame.",
    icon: <path d="M4 9.5h16M4 14.5h16M9.5 4v16M14.5 4v16" />,
  },
  {
    title: "Evolução",
    text: "Desenvolvimento físico, mental e técnico para alunos de todos os níveis.",
    icon: <path d="M3.5 17.5 9 12l3.5 3.5 8-8M15 7.5h5.5V13" />,
  },
  {
    title: "Excelência",
    text: "Instrutores qualificados, metodologia organizada e acompanhamento próximo.",
    icon: <path d="M12 3.5 14.5 9l6 .7-4.5 4 1.3 5.8L12 16.6l-5.3 2.9L8 13.7l-4.5-4 6-.7L12 3.5Z" />,
  },
];

function MarqueeGroup({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {[...VALUES, ...VALUES].map((v, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`px-[0.35em] font-display text-[clamp(4rem,2rem+9vw,10rem)] font-extrabold uppercase italic leading-none ${
              i % 2 === 0
                ? "text-white/90"
                : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)]"
            }`}
          >
            {v}
          </span>
          <span className="size-[clamp(0.75rem,1.4vw,1.25rem)] rotate-45 bg-brand shadow-[0_0_24px_4px_rgba(250,7,9,0.55)]" />
        </span>
      ))}
    </div>
  );
}

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* Marquee: drifts on its own, speeds up and flips with the scroll. */
        const loop = gsap.to("[data-marquee]", { xPercent: -50, duration: 45, ease: "none", repeat: -1 });
        loop.totalTime(loop.duration() * 100);
        ScrollTrigger.create({
          trigger: "[data-marquee-wrap]",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            const dir = v < 0 ? -1 : 1;
            gsap.killTweensOf(loop);
            gsap
              .timeline()
              .to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 6)), duration: 0.25, ease: "power2.out" })
              .to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" });
          },
        });

        /* Heading */
        const heading = SplitText.create("[data-heading]", { type: "lines", mask: "lines" });
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-head]", start: "top 78%", once: true },
          })
          .from("[data-eyebrow]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.8 })
          .from(heading.lines, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05);

        /* Manifesto: words light up as you read down the page. */
        const manifesto = SplitText.create("[data-manifesto]", { type: "words" });
        gsap.fromTo(
          manifesto.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: "[data-manifesto-wrap]", start: "top 82%", end: "bottom 55%", scrub: 0.6 },
          },
        );

        gsap.from("[data-commit]", {
          x: -20,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-commits]", start: "top 85%", once: true },
        });

        /* Pillars */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-pillars]", start: "top 80%", once: true },
          })
          .from("[data-pillar-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut", stagger: 0.1 })
          .from("[data-pillar]", { y: 36, opacity: 0, filter: "blur(8px)", duration: 1, stagger: 0.1 }, 0.15);
      });
    },
    { scope: root },
  );

  return (
    <section id="sobre" ref={root} className="relative overflow-x-clip isolate overflow-x-clip pt-28 sm:pt-36 lg:pt-44">
      <SectionSketch side="left" className="top-[62%]" />
      {/* ——— Values marquee ——— */}
      <div data-marquee-wrap className="-rotate-2">
        <p className="sr-only">{VALUES.join(", ")}</p>
        <div data-marquee className="flex w-max">
          <MarqueeGroup hidden />
          <MarqueeGroup hidden />
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-[88rem] px-5 sm:mt-32 sm:px-8 lg:px-12">
        {/* ——— Statement ——— */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-head className="lg:col-span-5">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Sobre a Yume
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] text-white"
            >
              Muito além da luta.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-4">
            <div data-manifesto-wrap className="max-w-[40rem]">
              <p
                data-manifesto
                className="text-balance text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] font-medium leading-[1.2] tracking-[-0.015em] text-white"
              >
                As artes marciais desenvolvem confiança, disciplina, condicionamento, estratégia e
                autocontrole.
              </p>
              <p data-manifesto className="mt-6 text-pretty text-lead leading-relaxed text-white/70">
                Na Yume, cada aluno recebe orientação para evoluir com segurança, respeito e
                constância, sempre de acordo com o seu nível.
              </p>
            </div>
            <ul data-commits className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {COMMITMENTS.map((c) => (
                <li key={c} data-commit className="flex items-start gap-3 text-[1.0625rem] leading-snug text-white/75">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-strong/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m3.5 8.5 3 3 6-7" />
                    </svg>
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ——— Pillars ——— */}
        <ul data-pillars className="mt-20 grid grid-cols-2 gap-x-5 gap-y-10 sm:mt-32 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <li key={p.title} className="group/pillar relative pt-5 sm:pt-7">
              <span data-pillar-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/20" />
              <span
                aria-hidden
                className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-brand to-brand/0 transition-[scale] duration-700 ease-fluid group-hover/pillar:scale-x-100"
              />
              <div data-pillar>
                <svg
                  viewBox="0 0 24 24"
                  className="size-6 text-brand transition sm:size-8-[translate] duration-700 ease-fluid group-hover/pillar:-translate-y-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {p.icon}
                </svg>
                <h3 className="mt-4 font-display text-[1.7rem] font-extrabold uppercase italic leading-none text-white sm:mt-6 sm:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-2.5 max-w-[22rem] text-[0.9375rem] leading-relaxed text-white/60 sm:mt-3 sm:text-base">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
