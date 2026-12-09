"use client";

import { useEffect, useState } from "react";
import { HOURS } from "@/lib/nav";

function read() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: HOURS.timeZone,
    hour: "numeric",
    hour12: false,
    weekday: "short",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value) % 24;
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
  const openDay = (HOURS.openDays as readonly number[]).includes(day);
  return openDay && hour >= HOURS.openHour && hour < HOURS.closeHour;
}

/** "Aberto agora" chip. Computed after mount so server and client markup match. */
export function OpenStatus({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const tick = () => setOpen(read());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-eyebrow font-medium text-white/80 ${className}`}
    >
      <span className="relative flex size-2">
        {open && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400/70 motion-reduce:hidden" />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ${open ? "bg-emerald-400" : "bg-white/35"}`}
        />
      </span>
      {open ? `Aberto agora · até ${HOURS.closeHour}h` : `Fechado · abre às ${HOURS.openHour}h`}
    </span>
  );
}
