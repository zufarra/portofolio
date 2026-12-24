"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/editorial-content";
import { useHydrated } from "@/lib/use-hydrated";
import { Board } from "./board";
import { Button } from "./button";
import { ButtonLink } from "./button-link";
import { Icon } from "./icons";
import { NatureAudioToggle } from "./nature-audio";
import { RouteLink } from "./route-link";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/experience", label: "Experience", match: (p: string) => p.startsWith("/experience") },
  { href: "/projects", label: "Projects", match: (p: string) => p.startsWith("/projects") },
] as const;

/** The two ways to get in touch, the same in the navigation panel and the footer. */
function ContactLinks() {
  return (
    <div className="contact-links">
      <ButtonLink
        variant="secondary"
        className="button-icon"
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
        title="LinkedIn"
      >
        <Icon name="linkedin" size={24} />
      </ButtonLink>
      <ButtonLink
        variant="secondary"
        className="button-icon"
        href={`mailto:${profile.email}`}
        aria-label={`Email ${profile.email}`}
        title={profile.email}
      >
        <Icon name="mail" size={27} />
      </ButtonLink>
    </div>
  );
}

/** Home has no footer, so "Say hello" opens the contact links on every page. */
export function SiteHeader() {
  const ready = useHydrated();
  const pathname = usePathname();
  const [contactOpen, setContactOpen] = useState(false);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setContactOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !shell.current?.contains(event.target)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [contactOpen]);

  return (
    <header className="nav">
      <div className="wrap" ref={shell}>
        <span className="rope nav-rope" aria-hidden="true" />
        <span className="rope nav-rope" aria-hidden="true" />
        <div className="nav-bar wood">
          <RouteLink className="nav-item nav-brand" href="/" aria-label="Zufar, home">
            Zufar
          </RouteLink>
          <nav className="nav-links" aria-label="Main">
            {navigation.map((item) => (
              <RouteLink
                key={item.href}
                className="nav-item"
                href={item.href}
                aria-current={item.match(pathname) ? "page" : undefined}
                onClick={() => setContactOpen(false)}
              >
                {item.label}
              </RouteLink>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeToggle disabled={!ready} />
            <NatureAudioToggle disabled={!ready} />
            <Button
              aria-expanded={contactOpen}
              aria-controls="contact-panel"
              disabled={!ready}
              onClick={() => setContactOpen(!contactOpen)}
            >
              Say hello
            </Button>
          </div>
        </div>
        <div id="contact-panel" className="nav-panel" hidden={!contactOpen}>
          <Board>
            <p className="title-s">Let&apos;s talk</p>
            <ContactLinks />
          </Board>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <h2>Want to build something together?</h2>
      <ContactLinks />
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
