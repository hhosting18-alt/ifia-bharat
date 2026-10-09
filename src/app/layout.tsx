import "./globals.css";
import type { Metadata } from "next";
import { Archivo, Lato, Merriweather, Montserrat } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/footer";
import AnnouncementTicker from "@/components/announcement-ticker";
import { Toaster } from "@/components/ui/toaster";

// Primary typeface. Variable width axis powers the expanded display style (.font-wide).
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Kept so any inner page that references these variables keeps working.
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});
const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "IFIA Bharat - Empowering Innovators, Transforming Futures",
  description:
    "IFIA Bharat supports innovators and startups through various programs, events, and resources.",
  keywords: "IFIA Bharat, innovation, startups, inventors, India, technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${archivo.variable} ${lato.variable} ${merriweather.variable} ${montserrat.variable} font-sans`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-saffron focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-50">
          <AnnouncementTicker />
          <Navbar />
        </header>
        <div id="main">{children}</div>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
