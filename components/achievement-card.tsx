import type { PortfolioAchievement } from "@/lib/editorial-content";
import { MediaGallery } from "./media-gallery";
import { ScrollReveal } from "./scroll-reveal";

/** Visual proof-backed honor card displaying certificate or stage photo with lightbox zoom. */
export function HonorCard({
  achievement: item,
  index,
}: {
  achievement: PortfolioAchievement;
  index: number;
}) {
  const international = item.category.toLowerCase().includes("international");
  const isPortraitPhoto = item.id === "arkavidia";

  return (
    <ScrollReveal delay={index * 65} className="honor-card-wrap">
      <article className="honor-card board" data-tier={item.tier ?? "finalist"}>
        {item.evidence.length > 0 && (
          <div className="honor-media" data-portrait={isPortraitPhoto || undefined}>
            <MediaGallery
              items={item.evidence}
              label={`${item.event} documentation`}
              layout="single"
              thumbnailLimit={1}
            />
            {item.evidence.length > 1 && (
              <span className="honor-more-badge mono" aria-hidden="true">
                +{item.evidence.length - 1} cert
              </span>
            )}
          </div>
        )}

        <div className="honor-body">
          <div className="honor-meta">
            <span
              className="level"
              data-international={international || undefined}
              data-tier={item.tier}
            >
              {item.category}
            </span>
            <span className="mono honor-year">{item.year}</span>
          </div>

          <p className="honor-result">{item.title}</p>
          <h3>{item.event}</h3>
          {item.description && <p className="honor-desc">{item.description}</p>}
        </div>
      </article>
    </ScrollReveal>
  );
}
