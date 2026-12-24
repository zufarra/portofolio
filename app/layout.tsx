import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Pixelify_Sans, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-shell";
import { WorldTransitionProvider } from "@/components/world-transition";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { profile } from "@/lib/portfolio";
import "./globals.css";

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zufar Romli Amri — Software Engineering, AI & Cybersecurity",
    template: "%s — Zufar Romli Amri",
  },
  description: profile.description,
  alternates: { canonical: absoluteUrl() },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: "Zufar Romli Amri — Software Engineering, AI & Cybersecurity",
    description: profile.description,
    url: absoluteUrl(),
    images: [{ url: absoluteUrl("/social-preview.png"), width: 1200, height: 630, alt: "Zufar Romli Amri" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zufar Romli Amri",
    description: profile.description,
    images: [absoluteUrl("/social-preview.png")],
  },
  robots:
    process.env.SITE_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fontVars = [
    pixelifySans.variable,
    spaceGrotesk.variable,
    dmSans.variable,
    jetbrainsMono.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontVars}>
      <head>
        <link rel="preload" as="image" href="/scene/hero-2x.webp" />
      </head>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <WorldTransitionProvider header={<SiteHeader />}>
          {children}
        </WorldTransitionProvider>
      </body>
    </html>
  );
}
