"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-title]", {
          type: "chars",
          mask: "chars",
        });
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(split.chars, { yPercent: 110, stagger: 0.04, duration: 1.2 })
          .from("[data-sub]", { y: 20, opacity: 0, duration: 0.9 }, "-=0.6");
      });
    },
    { scope: root },
  );

  return (
    <section
      id="inicio"
      ref={root}
      className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 pt-28"
    >
      <h1
        data-title
        className="text-hero font-semibold leading-[0.9] tracking-tight"
      >
        Yume
      </h1>
      <p data-sub className="max-w-md text-center text-lead text-neutral-400">
        A high-end experience, built with Next.js, Tailwind and GSAP.
      </p>
    </section>
  );
}
