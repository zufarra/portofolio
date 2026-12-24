"use client";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { THEME_KEY } from "./theme-toggle.script";

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const isNight = () => document.documentElement.dataset.theme === "dark";

function setNight(night: boolean) {
  const apply = () => {
    if (night) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    flushSync(() => listeners.forEach((listener) => listener()));
  };
  try {
    localStorage.setItem(THEME_KEY, night ? "dark" : "light");
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded.
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}

/** A moon by day, a lit lantern by night. */
export function ThemeToggle({ disabled }: { disabled?: boolean }) {
  const night = useSyncExternalStore(subscribe, isNight, () => false);
  return (
    <button
      type="button"
      className="nav-item nav-theme"
      aria-label="Night mode"
      aria-pressed={night}
      title={night ? "Switch to day" : "Switch to night"}
      disabled={disabled}
      onClick={() => setNight(!isNight())}
    >
      <svg viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
        {/* Both are drawn and CSS picks one, so the icon is right before React starts. */}
        <g className="theme-lantern">
          <path fill="#d99c36" d="M4 0h1v1h2v1h1v1h-7v-1h1v-1h2zM1 7h7v1h-2v1h-3v-1h-2z" />
          <path fill="#f4bc5a" d="M1 3h7v4h-7z" />
          <path fill="#fff5df" d="M3 3h3v4h-3z" />
        </g>
        <path className="theme-moon" fill="currentColor" d="M3 0h2v1h-1v1h-1v3h1v1h3v-1h2v1h-1v2h-1v1h-4v-1h-1v-1h-1v-1h-1v-3h1v-2h1v-1h1z" />
      </svg>
    </button>
  );
}
