import type { Metadata } from "next";
import { DM_Sans, Jersey_15 } from "next/font/google";
import { themeScript } from "@/components/theme-toggle.script";
import { SiteHeader } from "@/components/site-shell";
import { WorldTransitionProvider } from "@/components/world-transition";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { profile } from "@/lib/editorial-content";
import "./globals.css";
import "./design.css";
import "./night.css";

const jersey = Jersey_15({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jersey",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-dm-sans",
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
  return (
    <html lang="en" suppressHydrationWarning className={`${jersey.variable} ${dmSans.variable}`}>
      <head>
        {/* Runs before the first paint, so a saved night never flashes as day. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" as="image" href="/scene/landscape.webp" />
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
