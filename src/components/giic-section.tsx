import { ArrowUpRight } from "lucide-react";
import { GIIC_2026 } from "@/lib/events";

const programmes = [
  {
    name: "Challenge-to-Invent",
    text: "A challenge for inventors to answer real problem statements with original inventions.",
  },
  {
    name: "Global Invention & Innovation Exhibition",
    text: "A showcase where inventors present their work to industry, investors and peers from around the world.",
  },
];

const spec = [
  { key: "Dates", value: GIIC_2026.dates },
  { key: "Venue", value: GIIC_2026.venueFull },
  { key: "Part of", value: `${GIIC_2026.host} 2026` },
  { key: "Programmes", value: GIIC_2026.programmes.join(", ") },
];

export default function GiicSection() {
  return (
    <section id="giic-2026" className="scroll-mt-28 bg-white text-ink">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold text-ink/55">{GIIC_2026.host} 2026</p>
          <h2 className="font-wide mt-3 text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] md:text-5xl">
            Global Invention &amp; Innovation Connect
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
            IFIA Bharat brings two programmes to the Bengaluru Tech Summit this November.
            Inventors, students and startups can apply to take part in either.
          </p>

          <div className="mt-10 space-y-8">
            {programmes.map((p) => (
              <div key={p.name} className="border-l-2 border-saffron pl-5">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-1.5 max-w-md leading-relaxed text-ink/70">{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spec sheet */}
        <div className="lg:col-span-6 lg:pl-6">
          <div className="overflow-hidden rounded-lg border border-ink/15">
            <div className="flex items-center justify-between bg-ink px-6 py-4 text-white">
              <span className="font-wide font-bold tracking-tight">GIIC 2026</span>
              <span className="text-sm text-white/60">Event details</span>
            </div>
            <dl className="divide-y divide-ink/10">
              {spec.map((row) => (
                <div key={row.key} className="grid gap-1 px-6 py-4 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <dt className="text-sm text-ink/55">{row.key}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-ink/10 bg-paper px-6 py-6">
              <p className="text-sm leading-relaxed text-ink/65">
                Eligibility, categories and deadlines are listed in the application form.
              </p>
              <a
                href={GIIC_2026.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex h-12 items-center gap-2 rounded-md bg-ink px-6 font-semibold text-white transition-colors hover:bg-ink-soft"
              >
                Know more &amp; apply
                <ArrowUpRight className="h-4 w-4 text-saffron transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
