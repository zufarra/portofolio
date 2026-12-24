"use client";
/* eslint-disable @next/next/no-img-element -- Small pixel art, scaled up in CSS. */
import { useEffect, useRef, type CSSProperties } from "react";

/** Places a child on the landscape, in art pixels: x from the left edge, y up from the bottom. */
const at = (x: number, y: number, extra?: CSSProperties) =>
  ({ "--x": x, "--y": y, ...extra }) as CSSProperties;

/** Fireflies over the grass, night only: x, y, delay in seconds. */
const fireflies: [number, number, number][] = [
  [92, 44, 0],
  [150, 30, 1.9],
  [214, 24, 3.2],
  [262, 66, 0.8],
  [304, 28, 2.4],
  [366, 34, 1.2],
  [398, 74, 3.7],
  [446, 40, 0.4],
];

/** Glints on the flooded terraces: x, y, delay in seconds. */
const glints: [number, number, number][] = [
  [111, 56, 0],
  [174, 62, 1.1],
  [232, 53, 2.3],
  [280, 47, 0.6],
  [322, 42, 1.7],
  [370, 50, 2.9],
  [407, 59, 0.3],
];

function Bird({ delay }: { delay: number }) {
  return (
    <svg
      className="bird"
      style={{ animationDelay: `${delay}s` }}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
    >
      <path className="bird-up" d="M0 0h1v1h1v1h3v-1h1v-1h1v1h-1v1h-1v1h-3v-1h-1v-1h-1z" />
      <path className="bird-down" d="M2 1h3v1h1v1h1v1h-1v-1h-1v-1h-3v1h-1v1h-1v-1h1v-1h1z" />
    </svg>
  );
}

export function HeroScene() {
  const stage = useRef<HTMLDivElement>(null);

  // The sky follows the mouse by at most two art pixels, so it always rests on the grid.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== "mouse") return;
      const shift = Math.round(((event.clientX / window.innerWidth) * 2 - 1) * -2);
      el.style.setProperty("--shift", String(shift));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="home-scene" ref={stage} aria-hidden="true">
      <div className="land">
        <img className="px land-art" src="/scene/landscape.webp" alt="" fetchPriority="high" />
        {glints.map(([x, y, delay]) => (
          <svg
            key={x}
            className="on-land glint"
            style={at(x, y, { animationDelay: `${delay}s` })}
            viewBox="0 0 3 3"
            shapeRendering="crispEdges"
          >
            <path d="M1 0h1v1h1v1h-1v1h-1v-1h-1v-1h1z" fill="#fffdf4" />
          </svg>
        ))}
        {fireflies.map(([x, y, delay]) => (
          <span key={x} className="on-land firefly" style={at(x, y, { animationDelay: `${-delay}s` })} />
        ))}
        <div className="on-land kite" style={at(376, 151)}>
          <svg viewBox="0 0 92 96" shapeRendering="crispEdges">
            <path d="M7 22L15 39 27 58 43 74 62 87 90 95" fill="none" stroke="#5b3a28" strokeOpacity="0.6" strokeWidth="0.6" />
          </svg>
          <img className="px" src="/scene/kite.png" alt="" />
        </div>
      </div>
      <div className="sky">
        <img className="px cloud cloud-a" src="/scene/cloud-large.png" alt="" />
        <img className="px cloud cloud-b" src="/scene/cloud-small.png" alt="" />
        <div className="flock">
          <Bird delay={0} />
          <Bird delay={0.15} />
          <Bird delay={0.3} />
        </div>
      </div>
    </div>
  );
}
