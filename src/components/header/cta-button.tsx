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

/** Pill CTA with a magnetic pull toward the cursor and a fill-sweep hover. */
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
    xTo.current?.((e.clientX - (r.left + r.width / 2)) * 0.25);
    yTo.current?.((e.clientY - (r.top + r.height / 2)) * 0.35);
  };

  const onLeave = () => {
    xTo.current?.(0);
    yTo.current?.(0);
  };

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
      className={`group relative inline-flex items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full bg-brand-strong ${size === "lg" ? "px-6 py-4 text-lg" : "px-6 py-3.5 text-nav"} font-semibold tracking-wide text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_10px_30px_-10px_rgba(250,7,9,0.7)] ${className}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
      />
      <span className="relative transition-colors duration-300 group-hover:text-black">
        {children}
      </span>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="relative size-3.5 transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12 12 4M5.5 4H12v6.5" />
      </svg>
    </a>
  );
}
