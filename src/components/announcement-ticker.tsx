import { GIIC_2026 } from "@/lib/events";

function Divider() {
  return <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ink/70" />;
}

function Segment() {
  return (
    <span className="flex shrink-0 items-center gap-4 pr-14">
      <span className="rounded-[3px] bg-ink px-2 py-0.5 text-[11px] font-bold tracking-wide text-saffron">
        {GIIC_2026.host}
      </span>
      <span className="font-wide font-extrabold tracking-tight">
        GLOBAL INVENTION &amp; INNOVATION CONNECT 2026
      </span>
      <Divider />
      <span className="font-semibold">17–19 NOVEMBER</span>
      <Divider />
      <span className="font-semibold">BIEC, BENGALURU</span>
      <Divider />
      <span>Challenge-to-Invent &amp; Global Invention &amp; Innovation Exhibition</span>
      <Divider />
      <span className="font-bold underline decoration-2 underline-offset-4">
        KNOW MORE &amp; APPLY
      </span>
    </span>
  );
}

/**
 * Site-wide single-line scrolling announcement.
 * The whole band is one link to the application form.
 * Pauses on hover/focus; shows a static line when reduced motion is requested.
 */
export default function AnnouncementTicker() {
  return (
    <a
      href={GIIC_2026.applyUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${GIIC_2026.host}: ${GIIC_2026.name}, ${GIIC_2026.dates}, ${GIIC_2026.venue}. ${GIIC_2026.programmes.join(" and ")}. Know more and apply (opens in a new tab).`}
      className="ticker relative block h-9 overflow-hidden bg-saffron text-[13px] text-ink"
    >
      <span
        aria-hidden
        className="ticker-track absolute inset-y-0 left-0 flex w-max animate-marquee items-center"
      >
        {/* Two identical halves so the -50% loop is seamless */}
        <Segment />
        <Segment />
        <Segment />
        <Segment />
      </span>

      <span
        aria-hidden
        className="ticker-static h-full items-center justify-center gap-3 px-4 font-semibold"
      >
        <span className="truncate">
          GIIC 2026, 17–19 Nov, BIEC Bengaluru
        </span>
        <span className="shrink-0 font-bold underline decoration-2 underline-offset-4">
          Know more &amp; apply
        </span>
      </span>

      {/* Soft edges */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-saffron to-transparent"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-saffron to-transparent"
      />
    </a>
  );
}
