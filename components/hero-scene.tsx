"use client";
/* eslint-disable @next/next/no-img-element -- Generated pixel landscape, served locally. */
import { useEffect, useRef, type CSSProperties } from "react";

type Palette = Record<string, string>;

/** Joins equal neighbours into one bar, so see-through sprites show no seams. */
function runs(row: string) {
  const out: { x: number; width: number; ch: string }[] = [];
  [...row].forEach((ch, x) => {
    const last = out[out.length - 1];
    if (last && last.ch === ch) last.width += 1;
    else out.push({ x, width: 1, ch });
  });
  return out;
}

/** Draws a tiny pixel sprite from text rows ('.' = transparent). */
function Sprite({
  rows,
  palette,
  className,
  style,
}: {
  rows: string[];
  palette: Palette;
  className?: string;
  style?: CSSProperties;
}) {
  const width = Math.max(...rows.map((r) => r.length));
  return (
    <svg
      className={className}
      style={style}
      viewBox={`0 0 ${width} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        runs(row).map(({ x, width: bar, ch }) =>
          palette[ch] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={bar} height="1" fill={palette[ch]} />
          ) : null,
        ),
      )}
    </svg>
  );
}

const cloudPalette = { W: "#fff7ec", S: "#f2d9c6" };
const bigCloud = [
  "......WWWW..........",
  "....WWWWWWWW..WWW...",
  "..WWWWWWWWWWWWWWWW..",
  ".WWWWWWWWWWWWWWWWWW.",
  "WWWWWWWWWWWWWWWWWWWW",
  ".SSSSSSSSSSSSSSSSSS.",
];
const smallCloud = [
  "...WWWW.....",
  ".WWWWWWWWW..",
  "WWWWWWWWWWWW",
  ".SSSSSSSSSS.",
];
const mistCloud = [
  "....MMMMMM..........MMMM....",
  "..MMMMMMMMMMMM....MMMMMMMM..",
  "MMMMMMMMMMMMMMMMMMMMMMMMMMMM",
];

const birdPalette = { B: "#3b3427" };
const birdUp = ["B.....B", ".B...B.", "..BBB..", "......."];
const birdDown = [".......", "..BBB..", ".B...B.", "B.....B"];

const kitePalette = { R: "#c8473a", W: "#fbf4e8", K: "#5a3b22" };
const kite = [
  "....K....",
  "...RKR...",
  "..RRKRR..",
  ".RRRKRRR.",
  "KKKKKKKKK",
  ".WWWKWWW.",
  "..WWKWW..",
  "...WKW...",
  "....K....",
];
const bow = ["Y.Y", ".Y."];

const sparkle = [".W.", "WWW", ".W."];

/** Approximate water positions in the landscape (percent of the scene). */
const sparkles: [number, number, number][] = [
  [21, 81, 0],
  [33, 79, 1.1],
  [44, 82, 2.3],
  [53, 84, 0.6],
  [61, 86, 1.7],
  [70, 83, 2.9],
  [77, 80, 0.3],
  [86, 77, 1.9],
];

function Bird({ delay }: { delay: number }) {
  return (
    <span className="bird" style={{ animationDelay: `${delay}s` }}>
      <Sprite rows={birdUp} palette={birdPalette} className="bird-up" />
      <Sprite rows={birdDown} palette={birdPalette} className="bird-down" />
    </span>
  );
}

export function HeroScene() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = (event.clientY / window.innerHeight) * 2 - 1;
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="scene" ref={stage} aria-hidden="true">
      <div className="scene-world">
        <div className="layer layer-land">
          <img src="/scene/hero-2x.webp" alt="" className="scene-img" fetchPriority="high" />
          <Sprite rows={mistCloud} palette={{ M: "rgba(255,248,238,0.55)" }} className="mist mist-a" />
          <Sprite rows={mistCloud} palette={{ M: "rgba(255,248,238,0.4)" }} className="mist mist-b" />
          {sparkles.map(([x, y, d]) => (
            <Sprite
              key={`${x}-${y}`}
              rows={sparkle}
              palette={{ W: "#fffdf4" }}
              className="sparkle"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }}
            />
          ))}
        </div>

        <div className="layer layer-sky">
          <Sprite rows={bigCloud} palette={cloudPalette} className="cloud cloud-a" />
          <Sprite rows={smallCloud} palette={cloudPalette} className="cloud cloud-b" />
          <Sprite rows={bigCloud} palette={cloudPalette} className="cloud cloud-c" />
          <Sprite rows={smallCloud} palette={cloudPalette} className="cloud cloud-d" />

          <div className="flock">
            <Bird delay={0} />
            <Bird delay={0.15} />
            <Bird delay={0.3} />
          </div>

          <svg className="kite-string" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M 82.1 22.8 Q 87 47 97 72"
              fill="none"
              stroke="rgba(70,52,34,0.45)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="kite">
            <Sprite rows={kite} palette={kitePalette} className="kite-body" />
            <div className="kite-tail">
              <Sprite rows={bow} palette={{ Y: "#e5a43b" }} className="kite-bow" />
              <Sprite rows={bow} palette={{ Y: "#e5a43b" }} className="kite-bow" />
              <Sprite rows={bow} palette={{ Y: "#e5a43b" }} className="kite-bow" />
            </div>
          </div>
        </div>
      </div>

      <div className="scene-veil" />
    </div>
  );
}
