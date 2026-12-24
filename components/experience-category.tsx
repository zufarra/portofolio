import type { ExperienceCategory } from "@/lib/editorial-content";

export const categoryLabel = (category: ExperienceCategory) =>
  category === "work" ? "Work" : category === "organization" ? "Organization" : "Volunteering";

export function ExperienceCategoryLabel({ category }: { category: ExperienceCategory }) {
  return (
    <span className="cat-tag" data-category={category}>
      {categoryLabel(category)}
    </span>
  );
}

export function orgInitials(name: string) {
  if (name.includes("Bank Negara Indonesia")) return "BNI";
  if (name.startsWith("Faculty of Computer Science")) return "UI";
  if (name.startsWith("Dasar-Dasar")) return "DDP";
  if (name.startsWith("RISTEK")) return "RTK";
  const word = name.split(" ")[0].replace(/[^a-z0-9]/gi, "");
  return word.slice(0, 4).toUpperCase();
}
