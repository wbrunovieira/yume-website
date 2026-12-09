"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { LogoSketch } from "@/components/hero/logo-sketch";

/**
 * The line-only logo as a section backdrop. It draws itself while the section scrolls into
 * view and turns slightly as it passes. The parent section must be `relative isolate`.
 */
export function SectionSketch({ side = "right", className = "" }: { side?: "left" | "right"; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = root.current!;
        gsap.fromTo(
          "[data-sketch]",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger, start: "top 85%", end: "top 15%", scrub: 0.8 },
          },
        );
        gsap.fromTo(
          "[data-sketch-mark]",
          { rotate: side === "right" ? -10 : 10, yPercent: 8 },
          {
            rotate: side === "right" ? 6 : -6,
            yPercent: -8,
            ease: "none",
            scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        data-sketch-mark
        className={`absolute top-1/2 size-[min(120vw,52rem)] -translate-y-1/2 opacity-[0.11] ${
          side === "right" ? "-right-[min(40vw,16rem)]" : "-left-[min(40vw,16rem)]"
        } ${className}`}
      >
        <LogoSketch className="size-full" />
      </div>
    </div>
  );
}
