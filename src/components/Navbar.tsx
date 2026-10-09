"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const aboutItems = [
  {
    title: "About IFIA",
    href: "/about",
    description: "The international federation: its history, mission and global network.",
  },
  {
    title: "About IFIA Bharat",
    href: "/about/ifia-bharat",
    description: "Our work in India: mission, vision and impact.",
  },
  {
    title: "Message from the National Director",
    href: "/about/message",
    description: "A personal note from our National Director.",
  },
  {
    title: "Leadership team",
    href: "/about/leaderships",
    description: "The people leading IFIA Bharat.",
  },
];

const mainLinks = [
  { title: "Membership", href: "/memberships" },
  { title: "INV Membership", href: "/memberships/inv" },
  { title: "Get Involved", href: "/get-involved" },
  { title: "Open Innovation", href: "/open-innovation" },
];

const linkBase =
  "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <nav className="w-full border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="IFIA Bharat home"
          className="flex shrink-0 items-center gap-2 rounded-md bg-white px-2 py-1"
        >
          <Image
            src="/images/IFIA-bharat.jpeg"
            alt="IFIA Bharat"
            width={160}
            height={60}
            priority
            className="h-9 w-auto"
          />
          <span aria-hidden className="h-7 w-px bg-ink/15" />
          {/* IFIA-int.png has built-in empty padding, so it's scaled up to match the IFIA Bharat logo.
              Tweak scale-[1.7] / mx-5 if it looks off. */}
          <Image
            src="/images/IFIA-int.png"
            alt="IFIA International"
            width={100}
            height={40}
            priority
            className="mx-5 h-9 w-auto scale-[1.7]"
          />
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-2">
          <DesktopMenu pathname={pathname} />
          <Link
            href="/contact"
            className="ml-2 inline-flex h-9 items-center rounded-md border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-saffron hover:text-saffron"
          >
            Contact us
          </Link>
        </div>

        <button
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <span className="sr-only">{mobileMenuOpen ? "Close menu" : "Open menu"}</span>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && <MobileMenu pathname={pathname} />}
    </nav>
  );
}

function DesktopMenu({ pathname }: { pathname: string }) {
  const aboutActive = pathname.startsWith("/about");

  return (
    <NavigationMenu>
      <NavigationMenuList className="space-x-0.5">
        <NavigationMenuItem>
          <NavigationMenuLink asChild active={pathname === "/"}>
            <Link href="/" className={cn(linkBase, pathname === "/" && "text-white")}>
              Home
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-9 bg-transparent px-3 text-white/70 hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[active]:bg-transparent data-[state=open]:bg-white/10 data-[state=open]:text-white",
              aboutActive && "text-white"
            )}
          >
            About
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[540px] grid-cols-2 gap-1 p-3">
              {aboutItems.map((item) => (
                <li key={item.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className="block rounded-md p-3 text-ink transition-colors hover:bg-paper focus:bg-paper"
                    >
                      <span className="block text-sm font-semibold">{item.title}</span>
                      <span className="mt-1 block text-sm leading-snug text-ink/60">
                        {item.description}
                      </span>
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {mainLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink asChild active={active}>
                <Link href={link.href} className={cn(linkBase, active && "text-white")}>
                  {link.title}
                  {active && (
                    <span aria-hidden className="ml-2 h-1.5 w-1.5 rotate-45 bg-saffron" />
                  )}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const [isAboutOpen, setIsAboutOpen] = React.useState(pathname.startsWith("/about"));
  const item =
    "flex items-center justify-between border-b border-white/10 px-1 py-3.5 text-base font-medium text-white/85 hover:text-white";

  return (
    <div id="mobile-menu" className="border-t border-white/10 bg-ink-deep lg:hidden">
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
        <Link href="/" className={item}>
          Home
        </Link>

        <button
          className={cn(item, "w-full text-left")}
          onClick={() => setIsAboutOpen((open) => !open)}
          aria-expanded={isAboutOpen}
        >
          About
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", isAboutOpen && "rotate-180")}
          />
        </button>
        {isAboutOpen && (
          <div className="border-b border-white/10 py-2 pl-4">
            {aboutItems.map((about) => (
              <Link
                key={about.href}
                href={about.href}
                className="block py-2 text-sm text-white/70 hover:text-white"
              >
                {about.title}
              </Link>
            ))}
          </div>
        )}

        {mainLinks.map((link) => (
          <Link key={link.href} href={link.href} className={item}>
            {link.title}
          </Link>
        ))}

        <Link
          href="/contact"
          className="mt-5 flex h-11 items-center justify-center rounded-md bg-saffron font-semibold text-ink"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
