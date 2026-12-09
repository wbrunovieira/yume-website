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
      ref={root}
      className="flex min-h-screen flex-col items-center justify-center gap-6 px-6"
    >
      <h1 data-title className="text-7xl font-semibold tracking-tight md:text-9xl">
        Yume
      </h1>
      <p data-sub className="max-w-md text-center text-lg text-neutral-500">
        A high-end experience, built with Next.js, Tailwind and GSAP.
      </p>
    </section>
  );
}
