"use client";
import { useEffect, useRef } from "react";

export function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { ref.current?.setAttribute("data-offscreen", String(!entry.isIntersecting)); });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div className="hero-art" ref={ref} aria-hidden="true">
    <div className="hero-art-glow"/>
    <svg className="system-art" viewBox="0 0 660 600" fill="none">
      <defs>
        <linearGradient id="metal" x1="80" y1="70" x2="530" y2="480" gradientUnits="userSpaceOnUse"><stop stopColor="#141d35"/><stop offset=".2" stopColor="#28354f"/><stop offset=".34" stopColor="#b8c9df"/><stop offset=".39" stopColor="#f2f4f6"/><stop offset=".44" stopColor="#586d8e"/><stop offset=".57" stopColor="#10192b"/><stop offset=".78" stopColor="#283a5c"/><stop offset=".9" stopColor="#8da6ca"/><stop offset="1" stopColor="#15213b"/></linearGradient>
        <linearGradient id="metal-edge" x1="170" y1="100" x2="440" y2="500" gradientUnits="userSpaceOnUse"><stop stopColor="#536c92"/><stop offset=".25" stopColor="#d8e5f8"/><stop offset=".55" stopColor="#263553"/><stop offset="1" stopColor="#081227"/></linearGradient>
        <linearGradient id="blue-face" x1="240" y1="190" x2="417" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#8abbff"/><stop offset=".28" stopColor="#3986ff"/><stop offset=".62" stopColor="#1b4ee9"/><stop offset="1" stopColor="#14289c"/></linearGradient>
        <linearGradient id="blue-side" x1="310" y1="220" x2="440" y2="360" gradientUnits="userSpaceOnUse"><stop stopColor="#1257e6"/><stop offset="1" stopColor="#08164f"/></linearGradient>
        <linearGradient id="wire" x1="130" y1="200" x2="550" y2="460" gradientUnits="userSpaceOnUse"><stop stopColor="#24448b"/><stop offset=".4" stopColor="#4b98ff"/><stop offset=".7" stopColor="#3358dd"/><stop offset="1" stopColor="#172143"/></linearGradient>
        <linearGradient id="amber" x1="420" y1="150" x2="470" y2="200" gradientUnits="userSpaceOnUse"><stop stopColor="#ffdfac"/><stop offset=".45" stopColor="#ffba66"/><stop offset="1" stopColor="#855027"/></linearGradient>
        <radialGradient id="core-light"><stop stopColor="#80c2ff"/><stop offset=".5" stopColor="#3d7aff"/><stop offset="1" stopColor="#1b3ec4"/></radialGradient>
        <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
        <filter id="blue-light" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
        <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M42 0H0V42" stroke="#608bd4" strokeOpacity=".09"/></pattern>
      </defs>
      <rect x="50" y="50" width="570" height="490" fill="url(#grid)"/>
      <ellipse cx="333" cy="487" rx="173" ry="25" fill="#02040b" opacity=".8" filter="url(#soft-shadow)"/>
      <g stroke="#396099" strokeWidth="1" opacity=".45"><path d="M42 172h60l37-37h49M473 106h62l25 25h64M463 475h71l30-30h56M70 435h62l34-34"/><circle cx="42" cy="172" r="3"/><circle cx="624" cy="131" r="3"/><circle cx="620" cy="445" r="3"/><circle cx="70" cy="435" r="3"/></g>
      <g className="assembly-float">
        <path d="M183 253C81 149 114 80 204 114c91 35 98 92 159 86 92-9 199 29 183 124-10 60-65 79-111 86" stroke="#06132a" strokeWidth="14"/>
        <path d="M183 249C81 145 114 76 204 110c91 35 98 92 159 86 92-9 199 29 183 124-10 60-65 79-111 86" stroke="url(#wire)" strokeWidth="9"/>
        <path d="M183 246C81 142 114 73 204 107" stroke="#8ebeff" strokeWidth="1.3" opacity=".8"/>
        <g transform="rotate(-29 330 300)">
          <ellipse cx="330" cy="309" rx="216" ry="133" stroke="#0a1327" strokeWidth="34"/>
          <ellipse cx="330" cy="300" rx="216" ry="133" stroke="url(#metal)" strokeWidth="30"/>
          <ellipse cx="330" cy="296" rx="216" ry="133" stroke="url(#metal-edge)" strokeWidth="1.5"/>
          <ellipse cx="330" cy="302" rx="200" ry="117" stroke="#263c64" strokeWidth="2"/>
        </g>
        <g transform="rotate(54 330 300)">
          <ellipse cx="330" cy="310" rx="198" ry="110" stroke="#080f20" strokeWidth="24"/>
          <ellipse cx="330" cy="300" rx="198" ry="110" stroke="url(#metal)" strokeWidth="23"/>
          <ellipse cx="330" cy="298" rx="198" ry="110" stroke="url(#metal-edge)" strokeWidth="1.4"/>
        </g>
        <g className="core-rotate">
          <path d="m327 187 95 55v111l-95 56-96-56V242z" fill="#0b1c62" opacity=".8" filter="url(#blue-light)"/>
          <path d="m326 191 97 56-97 56-97-56z" fill="#729dff"/>
          <path d="m326 203 78 45-78 45-78-45z" fill="url(#core-light)"/>
          <path d="m229 247 97 56v106l-97-56z" fill="url(#blue-face)"/>
          <path d="m326 303 97-56v106l-97 56z" fill="url(#blue-side)"/>
          <path d="m241 267 72 42v76l-72-41z" fill="#2a5ff6"/>
          <path d="m251 286 51 29v51l-51-29z" fill="#0c2b8f"/>
          <path d="m251 286 9 5v40l42 24v11l-51-29z" fill="#77b6ff" opacity=".8"/>
          <path d="m340 315 69-40v68l-69 40z" fill="#0a1e63"/>
          <path d="m348 322 52-30v43l-52 30z" fill="#143fa3"/>
          <path d="m326 192 97 55-97 56-97-56zM326 303v105" stroke="#93c9ff" strokeWidth="1.1" opacity=".65"/>
          <path d="m278 247 48-28 49 28-49 28z" fill="#0b2476"/>
          <path d="m290 247 36-21 37 21-37 21z" fill="#4f91ff"/>
          <path d="m296 244 30-17 31 17" stroke="#b2dbff" strokeWidth="1.5"/>
        </g>
        <g transform="rotate(-29 330 300)"><path d="M114 300a216 133 0 0 0 432 0" stroke="#0a1327" strokeWidth="35" transform="translate(0 9)"/><path d="M114 300a216 133 0 0 0 432 0" stroke="url(#metal)" strokeWidth="30"/><path d="M114 296a216 133 0 0 0 432 0" stroke="url(#metal-edge)" strokeWidth="1.5"/></g>
        <path d="M201 364c-26 62-9 115 62 108 68-7 85-85 143-55" stroke="#0b1633" strokeWidth="12"/><path d="M201 361c-26 62-9 115 62 108 68-7 85-85 143-55" stroke="url(#wire)" strokeWidth="8"/>
        <g transform="translate(459 182) rotate(-28)"><rect x="-24" y="-17" width="48" height="35" rx="5" fill="#4f341e"/><rect x="-24" y="-22" width="48" height="33" rx="5" fill="url(#amber)"/><path d="M-13-19v27M0-19v27M13-19v27" stroke="#6e4628" strokeWidth="2" opacity=".6"/></g>
        <g transform="translate(164 381) rotate(30)"><rect x="-24" y="-22" width="48" height="45" rx="6" fill="#0a162b"/><rect x="-24" y="-27" width="48" height="42" rx="6" fill="url(#metal)"/><path d="M-11-11h22v10h-22z" fill="#376ddd"/><path d="M-8-8h16" stroke="#a9dcff" strokeWidth="2"/></g>
      </g>
      <g className="art-labels" fill="#91a4c7" fontSize="9" fontFamily="monospace" letterSpacing="2"><text x="73" y="139">BUILD</text><text x="529" y="97">EXPLORE</text><text x="483" y="507">UNDERSTAND</text></g>
      <g fill="#75e2f6"><circle cx="115" cy="133" r="2"/><circle cx="542" cy="352" r="2"/><circle cx="282" cy="471" r="2"/></g>
    </svg>
    <div className="hero-art-caption"><span className="caption-cross">+</span><span>SYSTEMS, CONNECTED.</span><span className="caption-line"/></div>
  </div>;
}
