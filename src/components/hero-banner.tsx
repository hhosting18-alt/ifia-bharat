import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Countdown from "@/components/countdown";
import PatentFigure from "@/components/patent-figure";
import { GIIC_2026 } from "@/lib/events";

function EventCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-lg border border-white/15 bg-ink-deep/90 p-5 text-white backdrop-blur-md ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-saffron">At {GIIC_2026.host} 2026</p>
          <p className="font-wide mt-1 text-lg font-bold leading-snug tracking-tight">
            {GIIC_2026.name}
          </p>
          <p className="mt-1 text-sm text-white/60">
            {GIIC_2026.dates}, {GIIC_2026.venue}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-start justify-between gap-5">
        <Countdown />
        <a
          href={GIIC_2026.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-11 items-center gap-2 rounded-md bg-saffron px-5 font-semibold text-ink transition-colors hover:bg-saffron-light"
        >
          Apply now
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="flex flex-col lg:grid lg:min-h-[640px] lg:grid-cols-2">
        {/* Photo: below the text on mobile, right half on desktop */}
        <div className="relative order-2 h-[260px] sm:h-[420px] lg:h-auto">
          <Image
            src="/images/homeimage.jpg"
            alt="IFIA Bharat innovators"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <span aria-hidden className="absolute inset-y-0 left-0 hidden w-1.5 bg-saffron lg:block" />
          <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-saffron lg:hidden" />
          <EventCard className="absolute bottom-8 left-8 right-8 hidden max-w-md lg:block xl:left-12" />
        </div>

        {/* Text */}
        <div className="relative order-1 flex items-center">
          <div
            aria-hidden
            className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_90%_80%_at_30%_50%,black,transparent)]"
          />
          {/* Patent-style bulb sketch, faint, sitting behind the headline */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 flex w-[75%] items-center justify-end opacity-[0.18] sm:w-[60%] lg:right-4 lg:w-[70%]"
          >
            <PatentFigure className="h-[92%] w-auto max-w-none" />
          </div>
          <div className="relative w-full px-4 py-14 sm:px-6 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
            <p className="max-w-md text-sm leading-relaxed text-white/60">
              Part of the International Federation of Inventors&apos; Associations, the global
              network for inventors.
            </p>

            <h1 className="font-wide mt-5 text-[clamp(2.3rem,4.4vw,4.1rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
              Empowering Indian innovators to lead the world.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              We help inventors and startups take ideas from the bench to the market, with
              mentorship, funding routes and a seat at the world&apos;s invention events.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/memberships"
                className="inline-flex h-12 items-center rounded-md bg-saffron px-6 font-semibold text-ink transition-colors hover:bg-saffron-light"
              >
                Join IFIA Bharat
              </Link>
              <Link
                href="/memberships/inv"
                className="inline-flex h-12 items-center rounded-md border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
              >
                Explore INV membership
              </Link>
            </div>

            <EventCard className="mt-12 lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
