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
  const external = href.startsWith("http");

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={(e) => {
        if (external) return;
        if (onNavigate) {
          e.preventDefault();
          onNavigate();
        } else if (scrollToHref(href)) {
          e.preventDefault();
        }
      }}
      className={`group relative inline-flex items-center justify-between gap-4 overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(180deg,#e80f09_0%,#bd0500_100%)] font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_1px_rgba(255,255,255,0.06),0_14px_34px_-14px_rgba(250,7,9,0.85)] transition-[scale,box-shadow] duration-500 ease-fluid active:scale-[0.98] ${
        large ? "h-14 pl-7 pr-2 text-lg" : "h-11 pl-5 pr-1 text-nav"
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
        <svg viewBox="0 0 24 24" className="size-[1.125rem]" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3.3 3.9c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.300 0 1.300 1 2.600 1.100 2.800.1.2 1.900 3 4.700 4.200 2.300.9 2.800.8 3.300.7.500 0 1.600-.6 1.800-1.300.2-.6.2-1.200.1-1.300 0-.1-.2-.2-.5-.3l-2-1c-.2-.1-.4-.2-.6.100l-.8 1c-.2.2-.300.2-.6.100-.3-.2-1.200-.5-2.400-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.300 0-.4.100-.6l.4-.6c.1-.1.100-.300 0-.5l-.9-2.100c-.2-.5-.4-.5-.6-.5Z" />
        </svg>
      </span>
    </a>
  );
}
