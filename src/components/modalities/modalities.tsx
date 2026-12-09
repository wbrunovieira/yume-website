"use client";

import { useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MODALITY_LIST } from "@/lib/modalities";
import { whatsappUrl } from "@/lib/nav";
import { CtaButton } from "@/components/header/cta-button";

export function Modalities() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(MODALITY_LIST[0].slug);
  const first = useRef(true);

  /* Scroll reveal: one sequence for the header, one for the list. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-heading]", { type: "lines", mask: "lines" });
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-head]", start: "top 78%", once: true },
          })
          .from("[data-eyebrow]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.8 })
          .from(split.lines, { yPercent: 110, rotate: 2, duration: 1.2, stagger: 0.1 }, 0.05)
          .from("[data-intro]", { y: 24, opacity: 0, filter: "blur(8px)", duration: 1 }, 0.35);

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-list]", start: "top 80%", once: true },
          })
          .from("[data-row-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.3, ease: "power3.inOut", stagger: 0.08 })
          .from("[data-row-name]", { yPercent: 115, duration: 1.1, stagger: 0.08 }, 0.1)
          .from("[data-row-meta]", { opacity: 0, x: 16, duration: 0.9, stagger: 0.08 }, 0.3);
      });
    },
    { scope: root },
  );

  /* Accordion: height tween + staggered content, driven by state. */
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const instant = reduce || first.current;
      first.current = false;

      gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
        const active = panel.dataset.panel === open;
        gsap.to(panel, {
          height: active ? "auto" : 0,
          duration: instant ? 0 : 0.85,
          ease: "power4.inOut",
          overwrite: true,
        });
        if (active && !instant) {
          gsap.fromTo(
            panel.querySelectorAll("[data-reveal]"),
            { y: 22, opacity: 0, filter: "blur(6px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out", stagger: 0.045, delay: 0.25 },
          );
        }
      });
    },
    { scope: root, dependencies: [open] },
  );

  /* Light that follows the pointer across a row (transform-only). */
  const onRowMove = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const glow = e.currentTarget.querySelector<HTMLElement>("[data-glow]");
    if (!glow) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(glow, { x: e.clientX - r.left - 240, duration: 0.6, ease: "power3.out", overwrite: true });
  };

  return (
    <section
      id="modalidades"
      ref={root}
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44"
    >
      <div className="mx-auto max-w-[88rem]">
        {/* ——— Header ——— */}
        <div data-head className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Modalidades
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] tracking-[-0.005em] text-white"
            >
              Cinco artes marciais, um só tatame.
            </h2>
          </div>
          <p data-intro className="max-w-[30rem] text-lead leading-relaxed text-white/65 lg:col-span-5 lg:pb-3">
            Escolha a modalidade para ver como é o treino. O botão de cada uma já abre o WhatsApp
            com a sua escolha na mensagem.
          </p>
        </div>

        {/* ——— List ——— */}
        <ul data-list className="mt-14 sm:mt-20">
          {MODALITY_LIST.map((m) => {
            const active = open === m.slug;
            return (
              <li
                key={m.slug}
                onPointerMove={onRowMove}
                className="group/row relative isolate overflow-hidden"
              >
                <span
                  data-row-rule
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/30 via-white/12 to-white/5"
                />
                {/* Pointer glow */}
                <span
                  data-glow
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-[480px] bg-[radial-gradient(closest-side,rgba(250,7,9,0.16),transparent)] opacity-0 transition-opacity duration-500 group-hover/row:opacity-100"
                />

                <h3>
                  <button
                    type="button"
                    aria-expanded={active}
                    aria-controls={`panel-${m.slug}`}
                    onClick={() => setOpen(active ? null : m.slug)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-8"
                  >
                    <span className="block overflow-hidden pr-[0.12em]">
                      <span
                        data-row-name
                        className={`block font-display text-[clamp(2.5rem,1.2rem+6vw,6.75rem)] font-extrabold uppercase italic leading-[0.92] transition-[color,translate] duration-500 ease-fluid group-hover/row:translate-x-2 ${
                          active
                            ? "bg-[linear-gradient(180deg,#ff4a3d_0%,#fa0709_45%,#b00400_100%)] bg-clip-text pr-[0.1em] text-transparent"
                            : "text-white/55 group-hover/row:text-white"
                        }`}
                      >
                        {m.name}
                      </span>
                    </span>

                    <span data-row-meta className="flex shrink-0 items-center gap-6">
                      <span className="hidden max-w-[16rem] text-right text-[0.9375rem] leading-snug text-white/50 md:block">
                        {m.tagline}
                      </span>
                      <span
                        aria-hidden
                        className={`relative grid size-12 place-items-center rounded-full ring-1 transition-[background-color,box-shadow,rotate] duration-500 ease-fluid sm:size-14 ${
                          active
                            ? "rotate-45 bg-brand-strong ring-white/20"
                            : "bg-white/[0.05] ring-white/15 group-hover/row:bg-white/[0.1]"
                        }`}
                      >
                        <svg viewBox="0 0 16 16" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                          <path d="M8 2.5v11M2.5 8h11" />
                        </svg>
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={`panel-${m.slug}`}
                  data-panel={m.slug}
                  role="region"
                  aria-label={m.name}
                  inert={!active}
                  className="h-0 overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 pt-1 sm:pb-12 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <p data-reveal className="text-lead leading-relaxed text-white/75">
                        {m.description}
                      </p>
                      {m.audiences.length > 0 && (
                        <p data-reveal className="mt-5 text-[0.9375rem] text-white/50">
                          Turmas: <span className="text-white/85">{m.audiences.join(", ")}</span>
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-4">
                      <p data-reveal className="text-[0.9375rem] font-medium text-white/50">
                        O que você desenvolve
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {m.benefits.map((b) => (
                          <li
                            key={b}
                            data-reveal
                            className="rounded-full bg-white/[0.05] px-4 py-2 text-[0.9375rem] text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-white/10"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div data-reveal className="lg:col-span-3 lg:justify-self-end">
                      <CtaButton
                        href={whatsappUrl(`Olá! Quero agendar uma aula experimental de ${m.name} na Yume.`)}
                        size="lg"
                        className="w-full lg:w-auto"
                      >
                        Agendar {m.name}
                      </CtaButton>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
          <li aria-hidden className="h-px bg-gradient-to-r from-white/30 via-white/12 to-white/5" />
        </ul>
      </div>
    </section>
  );
}
