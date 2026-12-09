"use client";

import { useRef } from "react";
import { SectionSketch } from "@/components/section-sketch";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { GOOGLE_RATING, REVIEWS, type Review } from "@/lib/reviews";

export function GoogleG({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Stars({ className = "size-5" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-[#fbbc05]" role="img" aria-label="5 estrelas">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} data-star viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden>
          <path d="M10 1.6 12.6 7l5.9.8-4.3 4.1 1 5.8L10 14.9l-5.2 2.8 1-5.8L1.5 7.8 7.4 7 10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

function Card({ review }: { review: Review }) {
  return (
    <figure className="w-[min(84vw,26rem)] shrink-0 rounded-[1.75rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10">
      <div className="flex h-full flex-col rounded-[calc(1.75rem-0.375rem)] bg-[#0d0d0d] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex items-center justify-between">
          <Stars className="size-4" />
          <GoogleG className="size-5" />
        </div>
        <blockquote className="mt-5 flex-1 text-[1.0625rem] leading-relaxed text-white/85">{review.text}</blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            aria-hidden
            className="grid size-10 place-items-center rounded-full bg-[linear-gradient(180deg,#e80f09,#bd0500)] text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
          >
            {initials(review.name)}
          </span>
          <span className="leading-tight">
            <span className="block font-medium text-white">{review.name}</span>
            <span className="block text-sm text-white/50">Avaliação no Google</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function Row({ items, reverse }: { items: Review[]; reverse?: boolean }) {
  return (
    <div
      data-row
      data-reverse={reverse || undefined}
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]"
    >
      <div data-track className="flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className={`flex shrink-0 items-stretch gap-5 pr-5 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
          >
            {items.map((r) => (
              <Card key={r.name} review={r} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const half = Math.ceil(REVIEWS.length / 2);

export function Reviews() {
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
          .from("[data-score]", { y: 40, opacity: 0, filter: "blur(10px)", duration: 1.2 }, 0.2)
          .from("[data-score] [data-star]", { scale: 0, rotate: -90, duration: 0.7, ease: "back.out(2.2)", stagger: 0.08 }, 0.55);

        /* The score counts up to 4,9. */
        const num = root.current!.querySelector<HTMLElement>("[data-num]")!;
        const counter = { v: 0 };
        gsap.to(counter, {
          v: 4.9,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head]", start: "top 78%", once: true },
          onUpdate: () => {
            num.textContent = counter.v.toFixed(1).replace(".", ",");
          },
        });

        /* Two rows drift in opposite directions and slow to a stop under the pointer. */
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          const track = row.querySelector("[data-track]");
          const reverse = row.hasAttribute("data-reverse");
          const loop = gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            { xPercent: reverse ? 0 : -50, duration: 70, ease: "none", repeat: -1 },
          );
          const speed = (to: number) => gsap.to(loop, { timeScale: to, duration: 0.6, ease: "power2.out", overwrite: true });
          const stop = () => speed(0);
          const go = () => speed(1);
          row.addEventListener("pointerenter", stop);
          row.addEventListener("pointerleave", go);
          return () => {
            row.removeEventListener("pointerenter", stop);
            row.removeEventListener("pointerleave", go);
          };
        });

        gsap.from("[data-rows]", {
          y: 60,
          opacity: 0,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-rows]", start: "top 88%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="avaliacoes" ref={root} className="relative isolate overflow-x-clip pb-28 sm:pb-36 lg:pb-44">
      <SectionSketch side="right" />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div data-head className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p
              data-eyebrow
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] px-4 py-2 text-eyebrow font-medium text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ring-1 ring-white/10"
            >
              <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_2px_rgba(250,7,9,0.8)]" />
              Avaliações
            </p>
            <h2
              data-heading
              className="mt-6 font-display text-[clamp(2.75rem,1.4rem+5.6vw,6.5rem)] font-extrabold uppercase italic leading-[0.9] text-white"
            >
              Quem treina, recomenda.
            </h2>
          </div>

          {/* Score */}
          <a
            data-score
            href={GOOGLE_RATING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/score block rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 transition-[box-shadow] duration-500 ease-fluid hover:ring-white/25 lg:col-span-5"
          >
            <span className="flex items-center gap-6 rounded-[calc(2rem-0.375rem)] bg-[#0d0d0d] px-6 py-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] sm:px-8 sm:py-6">
              <span
                data-num
                aria-hidden
                className="font-display text-[clamp(4.5rem,3rem+5vw,7rem)] font-extrabold italic leading-[0.8] text-white tabular-nums"
              >
                {GOOGLE_RATING.value}
              </span>
              <span className="flex flex-col gap-2">
                <Stars className="size-6" />
                <span className="flex items-center gap-2 text-[1.0625rem] font-medium text-white">
                  <GoogleG />
                  {GOOGLE_RATING.count} avaliações no Google
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.9375rem] text-white/60 transition-colors duration-300 group-hover/score:text-white">
                  Ver todas
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 11 11 5M6 5h5v5" />
                  </svg>
                </span>
              </span>
              <span className="sr-only">Nota {GOOGLE_RATING.value} de 5.</span>
            </span>
          </a>
        </div>
      </div>

      <div data-rows className="mt-14 flex flex-col gap-5 sm:mt-20">
        <Row items={REVIEWS.slice(0, half)} />
        <Row items={REVIEWS.slice(half)} reverse />
      </div>
    </section>
  );
}
