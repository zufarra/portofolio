"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { profile } from "@/lib/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let saved: string | null = null;
    try { saved = localStorage.getItem("zufar-motion"); } catch { /* Storage can be unavailable in private contexts. */ }
    const initial = saved === "paused" || (saved !== "playing" && preference.matches);
    setPaused(initial);
    document.documentElement.dataset.motion = initial ? "paused" : "playing";
    const onPreference = () => {
      let current: string | null = null;
      try { current = localStorage.getItem("zufar-motion"); } catch { /* Fall back to the system preference. */ }
      if (!current) { setPaused(preference.matches); document.documentElement.dataset.motion = preference.matches ? "paused" : "playing"; }
    };
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    preference.addEventListener("change", onPreference);
    window.addEventListener("scroll", onScroll, { passive: true });
    const onVisibility = () => { document.documentElement.dataset.hidden = String(document.hidden); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => { preference.removeEventListener("change", onPreference); window.removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab") {
        const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") || []);
        const first = links[0], last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); toggleRef.current?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggleRef.current?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  function toggleMotion() {
    const next = !paused;
    setPaused(next);
    document.documentElement.dataset.motion = next ? "paused" : "playing";
    try { localStorage.setItem("zufar-motion", next ? "paused" : "playing"); } catch { /* Motion control also works without storage. */ }
  }
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="container header-inner">
      <a href="/" className="wordmark" aria-label="Zufar Romli Amri, home">zufar<span className="wordmark-dot">.</span><span className="wordmark-slash">/</span></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="/#work">Work</a><a href="/#experience">Experience</a><a href="/#about">About</a></nav>
      <div className="header-actions">
        <button className="motion-toggle" onClick={toggleMotion} aria-pressed={paused}><Icon name={paused ? "play" : "pause"} size={13} /><span>{paused ? "Play animation" : "Pause animation"}</span></button>
        <a className="header-contact" href="/#contact">Let’s talk <Icon name="external" size={16}/></a>
        <button ref={toggleRef} className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"}/></button>
      </div>
    </div>
    <nav id="mobile-navigation" ref={menuRef} className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
      {[['Work', '/#work'], ['Experience', '/#experience'], ['About', '/#about'], ['Contact', '/#contact']].map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<Icon name="external"/></a>)}
    </nav>
  </header>;
}

export function ContactFooter() {
  const [copyState, setCopyState] = useState("");
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyState("Email copied."); }
    catch { setCopyState("Copy unavailable. Select the email address to copy it."); }
  }
  return <>
    <section id="contact" className="contact-section container" aria-labelledby="contact-heading">
      <div className="contact-top"><span className="eyebrow"><span className="tiny-cross">+</span> GET IN TOUCH</span><span className="contact-note">Good work starts with a conversation.</span></div>
      <div className="contact-main"><h2 id="contact-heading">Let’s build<br/>something <em>solid.</em></h2><a className="contact-circle" href={`mailto:${profile.email}`} aria-label={`Send an email to ${profile.email}`}><Icon name="external" size={36}/></a></div>
      <div className="contact-bottom"><div className="email-group"><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}</a><button className="copy-button" onClick={copyEmail} aria-label="Copy email address"><Icon name={copyState === "Email copied." ? "check" : "copy"} size={17}/></button><span className="copy-status" role="status">{copyState}</span></div><div className="social-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" size={15}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" size={15}/></a></div></div>
    </section>
    <footer className="site-footer container"><span>© {new Date().getFullYear()} {profile.name}</span><span className="footer-center">Built with curiosity. Refined with care.</span><a href="#top">Back to top <span aria-hidden="true">↑</span></a></footer>
  </>;
}
