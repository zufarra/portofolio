import type { Metadata } from "next";
import { SiteHeader, ContactFooter } from "@/components/site-shell";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { profile } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {default: "Zufar Romli Amri — Software Engineering & Cybersecurity", template: "%s — Zufar Romli Amri"},
  description: profile.description,
  alternates: {canonical: absoluteUrl()},
  openGraph: {type:"website",locale:"en_US",siteName:profile.name,title:"Zufar Romli Amri — Build with a security mindset",description:profile.description,url:absoluteUrl(),images:[{url:absoluteUrl("/social-preview.png"),width:1200,height:630,alt:"Zufar Romli Amri — Software Engineering × Cybersecurity"}]},
  twitter: {card:"summary_large_image",title:"Zufar Romli Amri",description:profile.description,images:[absoluteUrl("/social-preview.png")]},
  robots: process.env.SITE_INDEXABLE === "true" ? {index:true,follow:true} : {index:false,follow:false},
  icons: {icon:"/favicon.svg",shortcut:"/favicon.svg"},
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;550;600;650;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/></head><body id="top"><a className="skip-link" href="#main">Skip to content</a><SiteHeader/>{children}<ContactFooter/></body></html>;
}
