import { getLenis } from "@/lib/lenis";

const HEADER_OFFSET = -88;

/** Smooth-scrolls to an in-page anchor. Returns false when the target doesn't exist yet. */
export function scrollToHref(href: string): boolean {
  if (!href.startsWith("#")) return false;
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return false;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.4 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
  history.replaceState(null, "", href);
  return true;
}
