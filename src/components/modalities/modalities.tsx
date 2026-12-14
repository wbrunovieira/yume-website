"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MODALITY_LIST, TURMA_EVENT, type TurmaChoice } from "@/lib/modalities";
import { whatsappUrl } from "@/lib/nav";
import { CtaButton } from "@/components/header/cta-button";

const DAYS = [
  { id: "seg", label: "Seg" },
  { id: "ter", label: "Ter" },
  { id: "qua", label: "Qua" },
  { id: "qui", label: "Qui" },
  { id: "sex", label: "Sex" },
  { id: "sáb", label: "Sáb" },
] as const;

const PERIODS = [
  { id: "manhã", label: "Manhã", hint: "antes do meio-dia" },
  { id: "tarde", label: "Tarde", hint: "12h às 18h" },
  { id: "noite", label: "Noite", hint: "depois das 18h" },
] as const;

const LEVELS = ["Nunca treinei", "Já treinei antes", "Treino atualmente"] as const;

/** Shown for modalities that have no photo of their own yet. */
const FALLBACK_PHOTO = { src: "/modalities/academia.jpg", alt: "Logo da Yume na recepção da academia" };
const PHOTOS = [
  ...MODALITY_LIST.flatMap((m) => (m.photo ? [m.photo] : [])),
  FALLBACK_PHOTO,
];

const joinList = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} e ${items.at(-1)}`;

function Chip({
  selected,
  onClick,
  children,
  hint,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`group/chip inline-flex min-h-12 flex-col items-start justify-center min-w-0 rounded-2xl px-3.5 py-2.5 text-left text-base sm:px-5 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 transition-[background-color,color,box-shadow,scale] duration-500 ease-fluid active:scale-[0.96] ${
        selected
          ? "bg-[linear-gradient(180deg,#e80f09_0%,#bd0500_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_-12px_rgba(250,7,9,0.8)] ring-white/20"
          : "bg-white/[0.05] text-white/85 ring-white/12 hover:bg-white/[0.1] hover:ring-white/30"
      }`}
    >
      {children}
      {hint && (
        <span className={`text-[0.8125rem] font-normal ${selected ? "text-white/80" : "text-white/45"}`}>
          {hint}
        </span>
      )}
    </button>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div data-step className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[2.75rem_minmax(0,1fr)] sm:gap-x-5">
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-full bg-white/[0.06] font-display text-lg max-sm:mt-[-0.1rem] font-bold italic text-white/80 ring-1 ring-white/12"
      >
        {n}
      </span>
      <div className="contents sm:block">
        <h3 className="self-center text-lg font-medium leading-snug text-white sm:pt-1">{title}</h3>
        <div className="col-span-2 mt-4 sm:col-span-1">{children}</div>
      </div>
    </div>
  );
}

export function Modalities() {
  const root = useRef<HTMLElement>(null);
  const [slug, setSlug] = useState(MODALITY_LIST[0].slug);
  const [turma, setTurma] = useState<string | null>(null);
  const [days, setDays] = useState<string[]>([]);
  const [period, setPeriod] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const first = useRef(true);
  const seen = useRef<Set<string>>(new Set());

  const modality = MODALITY_LIST.find((m) => m.slug === slug)!;
  const activePhoto = modality.photo ?? FALLBACK_PHOTO;

  const lines = useMemo(() => {
    const ordered = DAYS.filter((d) => days.includes(d.id)).map((d) => d.id);
    return [
      `Modalidade: ${modality.name}`,
      turma && `Turma: ${turma}`,
      ordered.length > 0 && `Dias: ${joinList(ordered)}`,
      period && `Período: ${period}`,
      level && `Experiência: ${level.toLowerCase()}`,
    ].filter((l): l is string => Boolean(l));
  }, [modality, turma, days, period, level]);

  const greeting = "Olá! Quero agendar uma aula experimental na Yume.";
  const message = [greeting, ...lines.map((l) => `• ${l}`)].join("\n");

  const selectModality = (next: string) => {
    setSlug(next);
    const audiences = MODALITY_LIST.find((m) => m.slug === next)!.audiences;
    if (turma && !audiences.includes(turma)) setTurma(null);
  };

  /* A card in "Nossas turmas" pre-fills modality and class. */
  useEffect(() => {
    const onPick = (e: Event) => {
      const { slug: next, audience } = (e as CustomEvent<TurmaChoice>).detail;
      setSlug(next);
      setTurma(audience);
    };
    window.addEventListener(TURMA_EVENT, onPick);
    return () => window.removeEventListener(TURMA_EVENT, onPick);
  }, []);

  /* Scroll reveals. */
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
            scrollTrigger: { trigger: "[data-composer]", start: "top 80%", once: true },
          })
          .from("[data-row-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power3.inOut", stagger: 0.06 })
          .from("[data-row-name]", { yPercent: 115, duration: 1, stagger: 0.07 }, 0.1)
          .from("[data-card]", { y: 48, opacity: 0, filter: "blur(10px)", duration: 1.3 }, 0.15);

        gsap.utils.toArray<HTMLElement>("[data-step]").slice(1).forEach((step) => {
          gsap.from(step, {
            y: 32,
            opacity: 0,
            filter: "blur(8px)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 88%", once: true },
          });
        });

        gsap.to("[data-card-photo]", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: "[data-composer]", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  /* Modality detail: height tween + staggered content. */
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const instant = reduce || first.current;
      first.current = false;

      gsap.utils.toArray<HTMLElement>("[data-panel]").forEach((panel) => {
        const active = panel.dataset.panel === slug;
        gsap.to(panel, { height: active ? "auto" : 0, duration: instant ? 0 : 0.8, ease: "power4.inOut", overwrite: true });
        if (active && !instant) {
          gsap.fromTo(
            panel.querySelectorAll("[data-reveal]"),
            { y: 18, opacity: 0, filter: "blur(6px)" },
            { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power3.out", stagger: 0.04, delay: 0.25 },
          );
        }
      });
    },
    { scope: root, dependencies: [slug] },
  );

  /* Message preview: only the lines that just changed animate in. */
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fresh = gsap.utils
        .toArray<HTMLElement>("[data-msg-line]")
        .filter((el) => !seen.current.has(el.dataset.msgLine!));
      const initial = seen.current.size === 0;
      seen.current = new Set(lines);
      if (reduce || initial || fresh.length === 0) return;

      gsap.fromTo(
        fresh,
        { y: 12, opacity: 0, filter: "blur(6px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out", stagger: 0.05 },
      );
      gsap.fromTo("[data-bubble]", { scale: 0.985 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.6)" });
    },
    { scope: root, dependencies: [lines] },
  );

  return (
    <section id="agendar" ref={root} className="relative overflow-x-clip px-5 py-28 sm:px-8 sm:py-36 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        {/* ——— Header ——— */}
        <div data-head className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Agendamento
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] tracking-[-0.005em] text-white"
            >
              Escolha sua luta. Marque seu treino.
            </h2>
          </div>
          <p data-intro className="max-w-[30rem] text-lead leading-relaxed text-white/65 lg:col-span-5 lg:pb-3">
            Monte sua aula experimental em cinco toques. Suas escolhas viram a mensagem do
            WhatsApp, pronta para enviar.
          </p>
        </div>

        {/* ——— Composer ——— */}
        <div data-composer className="mt-14 grid gap-14 sm:mt-20 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex flex-col gap-14 lg:col-span-7">
            {/* 1 — Modality */}
            <Step n={1} title="Qual modalidade você quer treinar?">
              <ul>
                {MODALITY_LIST.map((m) => {
                  const active = slug === m.slug;
                  return (
                    <li key={m.slug} className="group/row relative">
                      <span
                        data-row-rule
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/30 via-white/12 to-white/5"
                      />
                      <button
                        type="button"
                        aria-pressed={active}
                        aria-controls={`panel-${m.slug}`}
                        onClick={() => selectModality(m.slug)}
                        className="flex w-full items-center justify-between gap-5 py-4 text-left sm:py-5"
                      >
                        <span className="block overflow-hidden pr-[0.12em]">
                          <span
                            data-row-name
                            className={`block font-display text-[clamp(2.25rem,1.2rem+4.2vw,4.5rem)] font-extrabold uppercase italic leading-[0.95] transition-[color,translate] duration-500 ease-fluid group-hover/row:translate-x-2 ${
                              active
                                ? "bg-[linear-gradient(180deg,#ff4a3d_0%,#fa0709_45%,#b00400_100%)] bg-clip-text pr-[0.1em] text-transparent"
                                : "text-white/45 group-hover/row:text-white"
                            }`}
                          >
                            {m.name}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-5">
                          <span className="hidden max-w-[14rem] text-right text-[0.9375rem] leading-snug text-white/50 xl:block">
                            {m.tagline}
                          </span>
                          <span
                            aria-hidden
                            className={`grid size-10 place-items-center rounded-full ring-1 transition-[background-color,box-shadow] duration-500 ease-fluid ${
                              active ? "bg-brand-strong ring-white/20" : "bg-white/[0.05] ring-white/15 group-hover/row:bg-white/[0.1]"
                            }`}
                          >
                            <svg
                              viewBox="0 0 16 16"
                              className={`size-4 transition-[opacity,scale] duration-500 ease-fluid ${active ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m3.5 8.5 3 3 6-7" />
                            </svg>
                          </span>
                        </span>
                      </button>
                      <div id={`panel-${m.slug}`} data-panel={m.slug} inert={!active} className="h-0 overflow-hidden">
                        <div className="pb-7">
                          <p data-reveal className="max-w-[38rem] text-[1.0625rem] leading-relaxed text-white/70">
                            {m.description}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {m.benefits.map((b) => (
                              <li
                                key={b}
                                data-reveal
                                className="rounded-full bg-white/[0.05] px-3.5 py-1.5 text-sm text-white/75 ring-1 ring-white/10"
                              >
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                })}
                <li aria-hidden className="h-px bg-gradient-to-r from-white/30 via-white/12 to-white/5" />
              </ul>
            </Step>

            {/* 2 — Class */}
            {modality.audiences.length > 0 && (
              <Step n={2} title="Para quem é a aula?">
                <div className="flex flex-wrap gap-2.5">
                  {modality.audiences.map((a) => (
                    <Chip
                      key={a}
                      selected={turma === a}
                      onClick={() => setTurma(turma === a ? null : a)}
                      hint={a === "Kids" ? "crianças" : "para mim"}
                    >
                      {a}
                    </Chip>
                  ))}
                </div>
              </Step>
            )}

            {/* 3 — Days */}
            <Step n={modality.audiences.length > 0 ? 3 : 2} title="Quais dias ficam melhores?">
              <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
                {DAYS.map((d) => (
                  <Chip
                    key={d.id}
                    selected={days.includes(d.id)}
                    onClick={() =>
                      setDays((prev) => (prev.includes(d.id) ? prev.filter((x) => x !== d.id) : [...prev, d.id]))
                    }
                  >
                    {d.label}
                  </Chip>
                ))}
              </div>
              <p className="mt-3 text-sm text-white/45">Pode marcar mais de um.</p>
            </Step>

            {/* 4 — Period */}
            <Step n={modality.audiences.length > 0 ? 4 : 3} title="Em que período?">
              <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
                {PERIODS.map((p) => (
                  <Chip
                    key={p.id}
                    selected={period === p.id}
                    onClick={() => setPeriod(period === p.id ? null : p.id)}
                    hint={p.hint}
                  >
                    {p.label}
                  </Chip>
                ))}
              </div>
            </Step>

            {/* 5 — Experience */}
            <Step n={modality.audiences.length > 0 ? 5 : 4} title="Você já treinou alguma luta?">
              <div className="flex flex-wrap gap-2.5">
                {LEVELS.map((l) => (
                  <Chip key={l} selected={level === l} onClick={() => setLevel(level === l ? null : l)}>
                    {l}
                  </Chip>
                ))}
              </div>
            </Step>
          </div>

          {/* ——— Live WhatsApp preview ——— */}
          <aside className="lg:col-span-5">
            <div data-card className="lg:sticky lg:top-32">
              {/* Double bezel: outer shell + inner core */}
              <div className="rounded-[2rem] bg-white/[0.04] p-1.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
                <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-[#0d0d0d] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <div data-card-photo className="absolute -inset-y-[10%] inset-x-0">
                      {PHOTOS.map((photo) => (
                        <Image
                          key={photo.src}
                          src={photo.src}
                          alt={photo.src === activePhoto.src ? photo.alt : ""}
                          fill
                          sizes="(min-width: 1024px) 36vw, 100vw"
                          className={`object-cover transition-[opacity,scale] duration-[900ms] ease-fluid ${
                            photo.src === activePhoto.src ? "scale-100 opacity-100" : "scale-105 opacity-0"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/30 to-transparent" />
                    <p className="absolute bottom-4 left-5 font-display text-3xl font-extrabold uppercase italic leading-none text-white">
                      Aula experimental
                    </p>
                  </div>

                  <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/brand/yume-logo.webp"
                        alt=""
                        width={1474}
                        height={1474}
                        sizes="40px"
                        className="size-10"
                      />
                      <div className="leading-tight">
                        <p className="font-medium text-white">Yume Escola de Lutas</p>
                        <p className="text-sm text-white/50">WhatsApp · (11) 93741-4446</p>
                      </div>
                    </div>

                    <div
                      data-bubble
                      aria-live="polite"
                      className="mt-5 origin-bottom-right rounded-2xl rounded-br-md bg-[#005c4b] px-4 py-3.5 text-[0.9375rem] leading-relaxed text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    >
                      <p>{greeting}</p>
                      <ul className="mt-1.5">
                        {lines.map((line) => {
                          const [label, value] = line.split(": ");
                          return (
                            <li key={line} data-msg-line={line}>
                              <span className="text-white/60">{label}:</span>{" "}
                              <span className="font-medium">{value}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <CtaButton href={whatsappUrl(message)} size="lg" className="mt-5 w-full">
                      Enviar no WhatsApp
                    </CtaButton>
                    <p className="mt-4 text-sm leading-relaxed text-white/50">
                      Você confere a mensagem antes de enviar. A equipe responde com os horários da
                      turma nos dias que você marcou.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
