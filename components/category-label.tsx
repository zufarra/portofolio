import type { ExperienceCategory } from "@/lib/editorial-content";
import { categoryLabel } from "./experience-category";

/** A colored square and plain text, never boxed, so it does not look clickable. */
export function CategoryLabel({
  category,
  kind,
}: {
  category: ExperienceCategory;
  /** Narrower type such as "Internship". */
  kind?: string;
}) {
  return (
    <span className="label category" data-category={category}>
      {categoryLabel(category)}
      {kind && ` · ${kind}`}
    </span>
  );
}
