import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const paths = [
  {
    who: "Inventors & startups",
    what: "Become a member and get mentorship, events and support for your invention.",
    href: "/memberships",
  },
  {
    who: "INV membership",
    what: "See what the IFIA INV membership includes and how to apply.",
    href: "/memberships/inv",
  },
  {
    who: "Institutions, mentors & investors",
    what: "Partner with us to back the next generation of Indian inventors.",
    href: "/get-involved",
  },
  {
    who: "Open innovation",
    what: "Bring a problem to a community of inventors who want to solve it.",
    href: "/open-innovation",
  },
];

export default function PathwaysSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <h2 className="font-wide max-w-2xl text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-4xl">
          Find your way in
        </h2>

        <ul className="mt-12 border-t border-white/15">
          {paths.map((p) => (
            <li key={p.href} className="border-b border-white/15">
              <Link
                href={p.href}
                className="group grid items-center gap-2 py-7 transition-colors md:grid-cols-[1fr_1fr_auto] md:gap-10"
              >
                <span className="font-wide text-xl font-bold tracking-tight transition-colors group-hover:text-saffron md:text-2xl">
                  {p.who}
                </span>
                <span className="max-w-md leading-relaxed text-white/60">{p.what}</span>
                <ArrowUpRight className="hidden h-6 w-6 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-saffron md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
