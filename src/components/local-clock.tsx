"use client";

import { useSyncExternalStore } from "react";

function formatPuneTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

let cachedTime = "";

function subscribe(onStoreChange: () => void) {
  cachedTime = formatPuneTime();
  const id = window.setInterval(() => {
    const next = formatPuneTime();
    if (next !== cachedTime) {
      cachedTime = next;
      onStoreChange();
    }
  }, 15_000);

  return () => window.clearInterval(id);
}

function getSnapshot() {
  if (!cachedTime) {
    cachedTime = formatPuneTime();
  }
  return cachedTime;
}

export function LocalClock({ className = "" }: { readonly className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, () => "");

  return (
    <span
      className={`inline-flex items-baseline gap-1.5 text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground tabular-nums ${className}`.trim()}
    >
      <span>Pune</span>
      {time && <span aria-label={`Local time in Pune: ${time}`}>{time}</span>}
    </span>
  );
}
