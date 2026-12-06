import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Outfit,
  Lato,
  Roboto,
  Roboto_Flex,
  Roboto_Mono,
  Bricolage_Grotesque,
  Playfair_Display,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/ThemeScript";
import { SkipLink } from "@/components/SkipLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Armadillo's real brand typefaces, used only inside the Armadillo
// design-system exhibit's type scale. next/font self-hosts these at build
// time, so visitors never hit a third-party font host.
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Turngate's real typefaces, used only inside the Turngate design-system
// exhibit: Roboto Flex for display/headings (its variable axis covers the Black
// display weight), Roboto for body/UI, Roboto Mono for code. next/font
// self-hosts each at build time, so visitors never hit a third-party font host.
const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

// The hero's mixed-type system. next/font self-hosts each at build time, so
// visitors never hit a third-party font host (privacy: no Google Fonts CDN).
// Bricolage Grotesque is the new body + UI face; Playfair (italic 900) and
// Instrument Serif carry two of the three headline lines.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  weight: ["900"],
  style: ["italic"],
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://melissadowell.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Melissa Dowell — Product Designer",
    template: "%s · Melissa Dowell",
  },
  description:
    "Product designer for complex technical systems — design systems, product, and research across security, music, and edge AI.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Melissa Dowell",
    title: "Melissa Dowell — Product Designer",
    description:
      "Product designer for complex technical systems — design systems, product, and research across security, music, and edge AI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melissa Dowell — Product Designer",
    description:
      "Product designer for complex technical systems — design systems, product, and research across security, music, and edge AI.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${lato.variable} ${robotoFlex.variable} ${roboto.variable} ${robotoMono.variable} ${bricolage.variable} ${playfair.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <ThemeScript />
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
