const reasons = [
  {
    title: "Global network",
    text: "Tap into the reach of the International Federation of Inventors' Associations and connect with innovators and industry leaders worldwide.",
  },
  {
    title: "Support end to end",
    text: "From the first idea to commercialisation: funding routes, mentorship and access to international markets.",
  },
  {
    title: "Proven track record",
    text: "Thousands of inventions and startups supported. A trusted partner for innovation and entrepreneurship in India.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="font-wide text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-4xl">
            Why innovators choose IFIA&nbsp;Bharat
          </h2>
        </div>

        <ul className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
          {reasons.map((r) => (
            <li key={r.title} className="grid gap-2 py-8 md:grid-cols-[220px_1fr] md:gap-10">
              <h3 className="text-lg font-bold">{r.title}</h3>
              <p className="max-w-xl leading-relaxed text-ink/70">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
