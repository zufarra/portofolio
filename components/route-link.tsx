"use client";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useWorldTransition } from "./world-transition";

/**
 * Client-side SPA route link with village-zoom world transition.
 * Keeps RootLayout (and the continuous nature ambience audio engine in SiteHeader)
 * mounted without restarting across pages. Hash-only and external links fall back
 * to native <a>.
 */
export function RouteLink({
  href,
  onClick,
  ...rest
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const transition = useWorldTransition();

  if (href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:")) {
    return <a href={href} onClick={onClick} {...rest} />;
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !transition
    ) {
      return;
    }
    event.preventDefault();
    transition.navigate(href);
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
