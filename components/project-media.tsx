"use client";
/* eslint-disable @next/next/no-img-element -- Local portfolio assets use native loading and a visible fallback. */
import { useState } from "react";
import type { PortfolioMedia, PortfolioProject } from "@/lib/editorial-content";
import { mediaSource } from "@/lib/media";

/** One card per row on phones, two on tablets, three on desktop. */
const CARD = "(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 400px";

function PixelCoverScenery({ tone }: { tone: PortfolioProject["tone"] }) {
  if (tone === "sky") {
    // Misty morning mountain peak
    return (
      <svg className="cover-scenery" viewBox="0 0 120 75" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" aria-hidden="true">
        {/* Soft clouds */}
        <path d="M12 14h10v2h4v3H8v-3h4z" fill="#ffffff" fillOpacity="0.8" />
        <path d="M90 18h8v2h3v2H87v-2h3z" fill="#ffffff" fillOpacity="0.72" />
        {/* Far peak */}
        <path d="M52 28h14l14 14 14 14v19H26V56l14-14z" fill="#8fb3c9" />
        <path d="M56 28h6l6 7h-3l-2-2-3 3-3-3-3 2z" fill="#eef6fa" />
        {/* Mid misty hills */}
        <path d="M0 48h18l14 8h24l18-8h26l20 6v21H0z" fill="#6f9c88" />
        {/* Foreground green ridge */}
        <path d="M0 59h30l18 4h34l22-5h16v17H0z" fill="#4f7a2b" />
        <path d="M0 66h46l24 3h50v6H0z" fill="#3b5f1e" />
      </svg>
    );
  }

  if (tone === "sun") {
    // Golden sunrise over layered hills & terraces
    return (
      <svg className="cover-scenery" viewBox="0 0 120 75" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" aria-hidden="true">
        {/* Warm sun */}
        <rect x="88" y="13" width="12" height="12" fill="#f7c873" />
        <rect x="90" y="11" width="8" height="16" fill="#f7c873" />
        <rect x="86" y="15" width="16" height="8" fill="#f7c873" />
        <rect x="90" y="15" width="8" height="8" fill="#fff2cc" />
        {/* Distant hills */}
        <path d="M0 46h24l16-10h16l18 10h24l22-6v35H0z" fill="#d9a66c" />
        {/* Layered green terraces */}
        <path d="M0 54h42l14 4h28l18-4h18v21H0z" fill="#84a85a" />
        <rect x="8" y="59" width="28" height="3" fill="#e9d8b4" fillOpacity="0.7" />
        <rect x="64" y="61" width="34" height="3" fill="#e9d8b4" fillOpacity="0.7" />
        <path d="M0 65h52l16 3h52v7H0z" fill="#4f7a2b" />
      </svg>
    );
  }

  // Twilight volcano with pixel stars (plum / leaf fallback)
  return (
    <svg className="cover-scenery" viewBox="0 0 120 75" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" aria-hidden="true">
      {/* Subtle twilight stars */}
      <rect x="18" y="14" width="2" height="2" fill="#fffdf4" />
      <rect x="34" y="22" width="1.5" height="1.5" fill="#fffdf4" />
      <rect x="96" y="12" width="2" height="2" fill="#fffdf4" />
      <rect x="106" y="24" width="1.5" height="1.5" fill="#fffdf4" />
      {/* Crescent moon */}
      <rect x="86" y="14" width="6" height="6" fill="#f6e6b4" />
      <rect x="89" y="14" width="4" height="4" fill="#ece3f0" />
      {/* Stratovolcano silhouette */}
      <path d="M48 34h16l18 16 14 10v15H18V60l14-10z" fill="#9c82a8" />
      <path d="M0 53h28l16 6h36l18-6h22v22H0z" fill="#7c638a" />
      <path d="M0 63h44l20 4h56v8H0z" fill="#5b4669" />
    </svg>
  );
}

/** Project cover: a real photo when supplied, otherwise an original pixel landscape panel. */
export function ProjectMedia({
  initials,
  label,
  media,
  tone = "leaf",
  eager = false,
}: {
  initials: string;
  label: string;
  media?: PortfolioMedia;
  tone?: PortfolioProject["tone"];
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const fallback = !media || failed;
  return (
    <div className="project-cover" data-fallback={fallback} data-tone={tone}>
      {!fallback ? (
        <img
          {...mediaSource(media, CARD)}
          alt={media.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <PixelCoverScenery tone={tone} />
          <div className="cover-badge" aria-hidden="true">
            <span className="cover-initials">{initials}</span>
            <small>{label}</small>
          </div>
        </>
      )}
    </div>
  );
}
