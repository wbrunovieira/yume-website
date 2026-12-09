import { getLenis } from "@/lib/lenis";

let autoScrolling = false;
let releaseTimer: number | undefined;

/** True while a programmatic (link-click) scroll is running. */
export const isAutoScrolling = () => autoScrolling;

const begin = () => {
  autoScrolling = true;
  window.clearTimeout(releaseTimer);
  releaseTimer = window.setTimeout(() => (autoScrolling = false), 3000); // failsafe
};
const end = () => {
  window.clearTimeout(releaseTimer);
  autoScrolling = false;
};

const headerOffset = () => {
  const bar = document.querySelector<HTMLElement>("[data-bar]");
  return -((bar?.offsetHeight ?? 80) + 16);
};

/** Smooth-scrolls to an in-page anchor. Returns false when the target doesn't exist yet. */
export function scrollToHref(href: string): boolean {
  if (!href.startsWith("#")) return false;
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return false;

  begin();
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: headerOffset(), duration: 1.4, onComplete: end });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(end, 900);
  }
  history.replaceState(null, "", href);
  return true;
}

export function scrollToTop() {
  begin();
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { duration: 1.4, onComplete: end });
  else {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(end, 900);
  }
}
