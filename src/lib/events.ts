// Single source of truth for the current headline event.
// Update these values (or swap the event out) and the ticker,
// hero countdown, event section and footer all follow.

export const GIIC_2026 = {
  name: "Global Invention & Innovation Connect 2026",
  host: "Bengaluru Tech Summit",
  dates: "17–19 November 2026",
  venue: "BIEC, Bengaluru",
  venueFull: "Bangalore International Exhibition Centre (BIEC), Bengaluru",
  programmes: [
    "Challenge-to-Invent",
    "Global Invention & Innovation Exhibition",
  ],
  // Times are IST. Countdown flips to "live" at start and "concluded" after end.
  startsAt: "2026-11-17T09:00:00+05:30",
  endsAt: "2026-11-19T18:00:00+05:30",
  applyUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSekcN0JtWul97-ceG_i2nYfunxIA2PLgTvf7m0e1bvZj105Jg/viewform",
} as const;
