/* eslint-disable @next/next/no-img-element -- Small, local SVG marks need no image service. */
import type { Technology } from "@/lib/editorial-content";

/** Brand logos with names. `compact` shows logo-only chips with an accessible label. */
export function TechTags({
  items,
  compact = false,
}: {
  items: Technology[];
  compact?: boolean;
}) {
  return (
    <ul className="tech-list" data-compact={compact || undefined}>
      {items.map((item) => (
        <li key={item.name} className="tech-chip" title={item.name}>
          {item.icon ? (
            <img src={`/tools/${item.icon}.svg`} alt="" width="16" height="16" loading="lazy" />
          ) : (
            <span className="tech-dot" aria-hidden="true" />
          )}
          <span className={compact ? "sr-only" : undefined}>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
