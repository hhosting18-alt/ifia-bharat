const stats = [
  {
    figure: "1,000+",
    label: "Startups incubated",
    text: "Nurtured through incubation, mentorship and funding, driving entrepreneurial success across India.",
  },
  {
    figure: "20+",
    label: "Events every year",
    text: "Summits, workshops and contests that put inventors in the same room as investors and industry.",
  },
  {
    figure: "50K+",
    label: "Innovators reached",
    text: "Helping minds across Bharat turn ideas into working inventions and real-world solutions.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col py-10 md:px-8 md:py-14 md:first:pl-0 md:last:pr-0">
              <dt className="order-2 mt-3 text-base font-semibold">{s.label}</dt>
              <dd className="font-wide order-1 text-5xl font-extrabold tracking-[-0.04em] md:text-6xl">
                {s.figure}
              </dd>
              <dd className="order-3 mt-2 max-w-xs text-sm leading-relaxed text-ink/65">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
