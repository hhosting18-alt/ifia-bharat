"use client";

import { useEffect, useState } from "react";
import { GIIC_2026 } from "@/lib/events";

const START = new Date(GIIC_2026.startsAt).getTime();
const END = new Date(GIIC_2026.endsAt).getTime();

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  // null until mounted, so server and client render the same markup
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);

  if (now !== null && now >= END) {
    return <p className="text-sm text-white/70">This year&apos;s edition has concluded.</p>;
  }

  if (now !== null && now >= START) {
    return (
      <p className="flex items-center gap-2 font-semibold text-saffron">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-saffron" />
        </span>
        Happening now at {GIIC_2026.venue}
      </p>
    );
  }

  const diff = now === null ? null : Math.max(0, START - now);
  const days = diff === null ? null : Math.floor(diff / 86_400_000);
  const hours = diff === null ? null : Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = diff === null ? null : Math.floor((diff % 3_600_000) / 60_000);

  const units = [
    { value: days, label: "days" },
    { value: hours, label: "hours" },
    { value: minutes, label: "min" },
  ];

  return (
    <div
      role="timer"
      aria-label={
        diff === null ? "Countdown to the event" : `${days} days, ${hours} hours and ${minutes} minutes to go`
      }
      className="flex items-start gap-1"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-start gap-1">
          <div className="text-center">
            <div className="font-wide flex h-11 min-w-[3ch] items-center justify-center rounded-md bg-white/[0.06] px-2.5 text-3xl font-extrabold tabular-nums leading-none text-white ring-1 ring-inset ring-white/10">
              {u.value === null ? "--" : pad(u.value)}
            </div>
            <div className="mt-1.5 text-[11px] text-white/50">{u.label}</div>
          </div>
          {i < units.length - 1 && (
            <span aria-hidden className="flex h-11 items-center text-2xl font-bold text-white/25">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
