import type { PortfolioAchievement } from "@/lib/editorial-content";
import { withDots } from "@/lib/text";
import { Icon } from "./icons";
import { MediaGallery } from "./media-gallery";

/** What kind of result this is: shown as a colored ribbon over each card. */
const ribbons = {
  arkavidia: { kind: "award", label: "Award", icon: "trophy" },
  ittoday: { kind: "finalist", label: "Finalist", icon: "flag" },
  "codex-hackathon": { kind: "selected", label: "Selected Team", icon: "people" },
  "htb-nightfall": { kind: "ranking", label: "Global Ranking", icon: "globe" },
} as const;

/** One result on the awards board; the photo or certificate opens in the viewer. */
export function Award({ achievement: item }: { achievement: PortfolioAchievement }) {
  const ribbon = ribbons[item.id as keyof typeof ribbons];
  return (
    <article className="award" data-kind={ribbon?.kind}>
      {item.evidence.length > 0 && (
        <div className="award-photo">
          {ribbon && (
            <p className="award-ribbon">
              <Icon name={ribbon.icon} size={22} />
              {ribbon.label}
            </p>
          )}
          <MediaGallery
            items={item.evidence}
            label={`${item.event} documentation`}
            layout="slides"
          />
        </div>
      )}
      <p className="label">
        {withDots(`${item.category} · ${item.year}`)}
      </p>
      <h3 className="title-s">{withDots(item.title)}</h3>
      <p className="strong">{item.event}</p>
      {item.description && <p>{item.description}</p>}
    </article>
  );
}
