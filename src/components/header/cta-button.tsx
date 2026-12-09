"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToHref } from "./scroll-to";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
  onNavigate?: () => void;
};

/**
 * Primary action. Red gradient pill with a nested icon "island", a light sheen
 * on hover and a magnetic pull toward the cursor.
 * Gradient stays within #e80f09 → #bd0500 so white text keeps ≥ 4.5:1 contrast.
 */
export function CtaButton({ href, children, className = "", size = "md", onNavigate }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      xTo.current = gsap.quickTo(ref.current, "x", { duration: 0.6, ease: "power3.out" });
      yTo.current = gsap.quickTo(ref.current, "y", { duration: 0.6, ease: "power3.out" });
    },
    { scope: ref },
  );

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    xTo.current?.((e.clientX - (r.left + r.width / 2)) * 0.22);
    yTo.current?.((e.clientY - (r.top + r.height / 2)) * 0.32);
  };

  const onLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

  const large = size === "lg";

  return (
    <a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate();
        } else if (scrollToHref(href)) {
          e.preventDefault();
        }
      }}
      className={`group relative inline-flex items-center justify-between gap-4 overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#e80f09_0%,#bd0500_100%)] font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_1px_rgba(255,255,255,0.06),0_14px_34px_-14px_rgba(250,7,9,0.85)] transition-[scale,box-shadow] duration-500 ease-fluid active:scale-[0.98] ${
        large ? "h-14 pl-7 pr-2 text-lg" : "h-12 pl-6 pr-1.5 text-nav"
      } ${className}`}
    >
      {/* Sheen sweep: transform-only */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-[900ms] ease-fluid group-hover:translate-x-[420%]"
      />
      <span className="relative">{children}</span>
      <span
        aria-hidden
        className={`relative grid shrink-0 place-items-center rounded-full bg-black/25 ring-1 ring-white/15 transition-[transform,background-color,color] duration-500 ease-fluid group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:scale-105 group-hover:bg-white group-hover:text-black ${
          large ? "size-10" : "size-9"
        }`}
      >
        <svg
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
        </svg>
      </span>
    </a>
  );
}
