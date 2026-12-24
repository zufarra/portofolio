"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { RouteLink as Link } from "./route-link";
import { Icon } from "./icons";
import { profile } from "@/lib/editorial-content";
import { useHydrated } from "@/lib/use-hydrated";
import { NatureAudioToggle } from "./nature-audio";

const navigation = [
  { href: "/", label: "home", match: (p: string) => p === "/" },
  { href: "/experience", label: "experience", match: (p: string) => p.startsWith("/experience") },
  { href: "/projects", label: "projects", match: (p: string) => p.startsWith("/projects") },
] as const;

export function ContactIconLinks() {
  return (
    <div className="footer-icons" aria-label="Contact links">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-icon-btn"
        aria-label="GitHub (opens in a new tab)"
        title="GitHub"
      >
        <Icon name="github" size={24} />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="footer-icon-btn"
        aria-label="LinkedIn (opens in a new tab)"
        title="LinkedIn"
      >
        <Icon name="linkedin" size={24} />
      </a>
      <a
        href={`mailto:${profile.email}`}
        className="footer-icon-btn"
        aria-label={`Email ${profile.email}`}
        title={profile.email}
      >
        <Icon name="mail" size={24} />
      </a>
    </div>
  );
}

export function SiteHeader() {
  const ready = useHydrated();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen && !contactOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setContactOpen(false);
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !shell.current?.contains(event.target)) {
        setMenuOpen(false);
        setContactOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, contactOpen]);

  return (
    <header className="site-header" data-home={pathname === "/" || undefined}>
      <div className="hud" ref={shell}>
        <Link className="brand" href="/" aria-label="Zufar Romli Amri, home">
          <span className="brand-mark" aria-hidden="true">
            Z
          </span>
          <span className="brand-name">zufar</span>
        </Link>

        <nav className="hud-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.match(pathname) ? "page" : undefined}
              onClick={() => {
                setMenuOpen(false);
                setContactOpen(false);
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hud-right">
          <NatureAudioToggle disabled={!ready} />
          <button
            type="button"
            className="btn btn-leaf btn-sm"
            aria-expanded={contactOpen}
            aria-controls="contact-panel"
            disabled={!ready}
            onClick={() => {
              setContactOpen(!contactOpen);
              setMenuOpen(false);
            }}
          >
            say hello
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            disabled={!ready}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setContactOpen(false);
            }}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>

        <div id="contact-panel" className="hud-panel contact-panel" hidden={!contactOpen}>
          <p className="panel-title">let&apos;s talk</p>
          <ContactIconLinks />
        </div>

        <nav id="mobile-nav" className="hud-panel mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.match(pathname) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <h2>Want to build something together?</h2>
        <ContactIconLinks />
      </div>
      <p className="footer-sign">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
