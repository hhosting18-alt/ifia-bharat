import Link from "next/link";
import { Facebook, Linkedin, Twitter, Instagram, ArrowUpRight } from "lucide-react";
import { GIIC_2026 } from "@/lib/events";

const explore = [
  { title: "About IFIA", href: "/about" },
  { title: "About IFIA Bharat", href: "/about/ifia-bharat" },
  { title: "Leadership team", href: "/about/leaderships" },
  { title: "Membership", href: "/memberships" },
  { title: "INV Membership", href: "/memberships/inv" },
  { title: "Get Involved", href: "/get-involved" },
  { title: "Open Innovation", href: "/open-innovation" },
  { title: "Contact us", href: "/contact" },
];

// TODO: replace with IFIA Bharat's own profile URLs
const social = [
  { name: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { name: "X (Twitter)", href: "https://twitter.com", Icon: Twitter },
  { name: "Instagram", href: "https://instagram.com", Icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="bg-ink-deep text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-wide text-2xl font-extrabold tracking-tight">IFIA Bharat</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Empowering Indian innovators to lead the world through invention, collaboration
              and excellence.
            </p>
            <ul className="mt-6 flex gap-2">
              {social.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-saffron hover:text-saffron"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="sr-only">{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="text-sm font-semibold text-white/45">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/75 hover:text-white">
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-4">
            <div className="rounded-lg border border-white/15 bg-white/[0.03] p-6">
              <p className="text-sm font-semibold text-saffron">{GIIC_2026.dates}</p>
              <p className="font-wide mt-2 text-lg font-bold leading-snug tracking-tight">
                {GIIC_2026.name}
              </p>
              <p className="mt-1 text-sm text-white/55">
                {GIIC_2026.host}, {GIIC_2026.venue}
              </p>
              <a
                href={GIIC_2026.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-saffron"
              >
                Know more &amp; apply
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IFIA Bharat. All rights reserved.</p>
          <Link href="/privacy" className="hover:text-white">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
