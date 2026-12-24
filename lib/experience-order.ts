import { experiences, type PortfolioExperience } from "./editorial-content";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Most recent first: ongoing roles, then by end date; work before organization before volunteering on ties. */
function sortWeight(entry: PortfolioExperience) {
  const period = entry.period;
  const ongoing = period.includes("Present");
  const parts = period.split(/[–-]/).map((s) => s.trim());
  const end = parts[parts.length - 1] ?? period;
  const years = [...period.matchAll(/\d{4}/g)].map((m) => Number(m[0]));
  const endYear = ongoing ? 2026 : Math.max(0, ...years);
  const endMonth = ongoing ? 12 : Math.max(0, MONTHS.findIndex((m) => end.includes(m))) + 1;
  const boost = entry.category === "work" ? 30 : entry.category === "organization" ? 20 : 10;
  return endYear * 10000 + endMonth * 100 + boost + ((years[0] ?? 2020) - 2020);
}

export const sortedExperiences: PortfolioExperience[] = [...experiences].sort(
  (a, b) => sortWeight(b) - sortWeight(a),
);
