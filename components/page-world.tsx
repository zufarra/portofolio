import type { ReactNode } from "react";
import { SiteFooter } from "./site-shell";

/**
 * Every inner page is one place from the home landscape, top to bottom:
 * "tree" runs from the sky down a trunk to the soil, "hut" is the wall and
 * floor inside the farmhouse. `ground` is the last section before the footer.
 */
export function PageWorld({
  world,
  header,
  compact = false,
  ground,
  children,
}: {
  world: "tree" | "hut";
  header: ReactNode;
  compact?: boolean;
  ground?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="page-world" data-world={world} data-compact={compact || undefined}>
      <main id="main">
        <div className="world-head">
          <div className="container">{header}</div>
        </div>
        <div className="world-body">
          <div className="container">{children}</div>
        </div>
        {(ground || world === "tree") && (
          <div className="world-ground">{ground && <div className="container">{ground}</div>}</div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
