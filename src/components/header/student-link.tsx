import { STUDENT_AREA } from "@/lib/nav";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-b from-white/[0.09] to-white/[0.02] font-medium text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/15 transition-[background-color,box-shadow,color,scale] duration-500 ease-fluid hover:text-white hover:ring-white/35 active:scale-[0.98]";

function UserIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5 shrink-0 transition-transform duration-500 ease-fluid group-hover:scale-110"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.5 20.5c.6-3.7 3.7-6 7.5-6s6.9 2.3 7.5 6" />
    </svg>
  );
}

/** Secondary action. Icon-only pill that grows a label on very wide screens. */
export function StudentLink({ variant = "compact" }: { variant?: "compact" | "block" }) {
  if (variant === "block") {
    return (
      <a
        href={STUDENT_AREA.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} h-14 w-full px-7 text-lg`}
      >
        <UserIcon />
        {STUDENT_AREA.label}
      </a>
    );
  }

  return (
    <a
      href={STUDENT_AREA.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${STUDENT_AREA.label} (abre em nova aba)`}
      title={STUDENT_AREA.label}
      className={`${base} h-12 min-w-12 min-[1536px]:px-5 min-[1536px]:text-nav`}
    >
      <UserIcon />
      <span className="hidden min-[1536px]:inline">{STUDENT_AREA.label}</span>
    </a>
  );
}
