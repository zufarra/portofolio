"use client";
/* eslint-disable @next/next/no-img-element -- Local documentation thumbnails. */
import { useState } from "react";
import { experienceCategories, experiences, type PortfolioExperience } from "@/lib/editorial-content";
import { sortedExperiences } from "@/lib/experience-order";
import { useHydrated } from "@/lib/use-hydrated";
import { RouteLink } from "./route-link";
import { ExperienceCategoryLabel, orgInitials } from "./experience-category";
import { ScrollReveal } from "./scroll-reveal";
import { Icon } from "./icons";

/** Even, so both sides of the tree carry the same number of boards. */
const INITIAL = 6;

function Thumb({ entry }: { entry: PortfolioExperience }) {
  if (entry.logo) {
    return (
      <span
        className="xp-thumb xp-logo"
        data-fit={entry.logo.fit ?? "contain"}
        style={{ backgroundColor: entry.logo.bg ?? "#ffffff" }}
      >
        <img src={entry.logo.src} alt={entry.logo.alt} decoding="async" />
      </span>
    );
  }
  const photo = entry.images[0];
  if (photo) {
    return (
      <span className="xp-thumb xp-photo">
        <img src={photo.thumb ?? photo.src} alt="" loading="lazy" decoding="async" />
        {entry.images.length > 1 && <span className="xp-count">+{entry.images.length - 1}</span>}
      </span>
    );
  }
  return (
    <span className="xp-thumb xp-mark" data-category={entry.category} aria-hidden="true">
      {orgInitials(entry.organization)}
    </span>
  );
}

export function ExperienceCard({
  entry,
  index = 0,
}: {
  entry: PortfolioExperience;
  index?: number;
}) {
  return (
    <li className="xp-item">
      <ScrollReveal delay={Math.min(index, 4) * 65}>
        <article className="xp-card board">
          <div className="xp-top">
            <Thumb entry={entry} />
            <div>
              <p className="xp-period">{entry.period}</p>
              <p className="xp-tags">
                <ExperienceCategoryLabel category={entry.category} />
                {entry.badge && <span className="xp-badge">{entry.badge}</span>}
              </p>
            </div>
          </div>
          <h3>{entry.title}</h3>
          <p className="xp-org">{entry.organization}</p>
          {entry.cardItems && entry.cardItems.length > 0 ? (
            <ol className="xp-role-list">
              {entry.cardItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          ) : entry.summary ? (
            <p className="xp-summary">{entry.summary}</p>
          ) : null}
          {entry.highlights && entry.highlights.length > 0 && (
            <ul className="chips">
              {entry.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
          <RouteLink href={`/experience/${entry.id}`} className="xp-cta">
            see details
            <Icon name="arrow" size={16} />
            <span className="sr-only">
              : {entry.title} at {entry.organization}
            </span>
          </RouteLink>
        </article>
      </ScrollReveal>
    </li>
  );
}

function SignpostIcon({ id }: { id: string }) {
  if (id === "work") {
    return (
      <svg className="sign-icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="2" width="4" height="2" fill="currentColor" />
        <rect x="2" y="4" width="8" height="6" fill="currentColor" />
        <rect x="5" y="6" width="2" height="2" fill="none" />
      </svg>
    );
  }
  if (id === "organization") {
    return (
      <svg className="sign-icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="2" width="2" height="9" fill="currentColor" />
        <rect x="5" y="2" width="5" height="4" fill="currentColor" />
        <rect x="6" y="3" width="2" height="2" fill="none" />
      </svg>
    );
  }
  if (id === "volunteering") {
    return (
      <svg className="sign-icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="5" y="6" width="2" height="4" fill="currentColor" />
        <rect x="2" y="4" width="4" height="3" fill="currentColor" />
        <rect x="6" y="3" width="4" height="3" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="sign-icon" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="1" width="2" height="10" fill="currentColor" />
      <rect x="1" y="5" width="10" height="2" fill="currentColor" />
      <rect x="4" y="4" width="4" height="4" fill="currentColor" />
    </svg>
  );
}

export function ExperienceList() {
  const ready = useHydrated();
  const [filter, setFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState(false);

  const matching = sortedExperiences.filter((e) => filter === "all" || e.category === filter);
  const shown = expanded ? matching : matching.slice(0, INITIAL);

  return (
    <div className="xp">
      <div className="tabs" role="group" aria-label="Filter experience by category">
        {experienceCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            disabled={!ready}
            aria-pressed={filter === category.id}
            aria-controls="experience-results"
            data-cat={category.id}
            onClick={() => {
              setFilter(category.id);
              setExpanded(false);
            }}
          >
            <SignpostIcon id={category.id} />
            <span>{category.label}</span>
            <span className="tab-count">
              {category.id === "all"
                ? experiences.length
                : experiences.filter((e) => e.category === category.id).length}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        Showing {shown.length} of {matching.length} experiences
      </p>

      {/* One tree; every experience is a board hanging from its own branch */}
      <div className="xp-tree">
        <ol id="experience-results" className="xp-list">
          {shown.map((entry, idx) => (
            <ExperienceCard entry={entry} index={idx} key={entry.id} />
          ))}
        </ol>

        {matching.length > INITIAL && (
          <div className="show-more">
            <button
              type="button"
              className="btn btn-ink"
              aria-expanded={expanded}
              aria-controls="experience-results"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "show less" : `show more (${matching.length - INITIAL})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
