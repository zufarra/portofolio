import type { ReactNode } from "react";

/** The one card on the site: a wooden frame with paper inside for reading. */
export function Board({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "article";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`board-card wood${className ? ` ${className}` : ""}`}>
      <div className="board-paper">{children}</div>
    </Tag>
  );
}
