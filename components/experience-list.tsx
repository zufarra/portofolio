"use client";
/* eslint-disable @next/next/no-img-element -- Local logos and small pixel art. */
import { useState, type ReactNode } from "react";
import { experienceCategories, type PortfolioExperience } from "@/lib/editorial-content";
import { sortedExperiences } from "@/lib/experience-order";
import { useHydrated } from "@/lib/use-hydrated";
import { Board } from "./board";
import { Button } from "./button";
import { CategoryLabel } from "./category-label";
import { RouteLink } from "./route-link";
import { ScrollReveal } from "./scroll-reveal";

/** Odd, so "Show more" takes the free spot on the right side of the tree. */
const INITIAL = 5;

const matches = (entry: PortfolioExperience, filter: string) =>
  filter === "all" || entry.category === filter;

function ExperienceCard({ entry }: { entry: PortfolioExperience }) {
  return (
    <Board as="article">
      <div className="entry-top">
        {entry.logo && (
          <img className="entry-logo" data-fit={entry.logo.fit} src={entry.logo.src} alt={entry.logo.alt} />
        )}
        <p className="small">
          {entry.period}
          {entry.location && <span className="entry-place">{entry.location}</span>}
        </p>
      </div>
      <h2 className="title-s">{entry.title}</h2>
      <p className="strong">{entry.organization}</p>
      {entry.cardItems?.length ? (
        <ul className="entry-roles">
          {entry.cardItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        entry.summary && <p className="card-summary">{entry.summary}</p>
      )}
      {entry.highlights?.length ? (
        <ul className="entry-facts small">
          {entry.highlights.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      ) : null}
      <div className="entry-end">
        <CategoryLabel category={entry.category} kind={entry.badge} />
        <RouteLink className="link" href={`/experience/${entry.id}`}>
          See details
          <span className="sr-only">
            : {entry.title} at {entry.organization}
          </span>
        </RouteLink>
      </div>
    </Board>
  );
}

/** One tree, newest entry first. `children` is whatever stands at its foot. */
export function ExperienceList({ children }: { children?: ReactNode }) {
  const ready = useHydrated();
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const shown = expanded ? sortedExperiences : sortedExperiences.slice(0, INITIAL);
  const hidden = sortedExperiences.length - INITIAL;
  const count = (id: string) => sortedExperiences.filter((entry) => matches(entry, id)).length;

  const choose = (id: string) => {
    setFilter(id);
    // Matches further down the tree must not stay behind "Show more".
    if (id !== "all" && sortedExperiences.slice(INITIAL).some((entry) => matches(entry, id))) {
      setExpanded(true);
    }
  };

  return (
    <>
      <div className="wrap filters" role="group" aria-label="Filter experience">
        {experienceCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="button button-secondary filter"
            disabled={!ready}
            aria-pressed={filter === category.id}
            aria-controls="experience-results"
            onClick={() => choose(category.id)}
          >
            {category.label} {count(category.id)}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {filter === "all"
          ? `Showing ${shown.length} of ${sortedExperiences.length} experiences`
          : `${count(filter)} of ${sortedExperiences.length} experiences match`}
      </p>

      <div className="wrap tree">
        <div className="tree-trunk" aria-hidden="true" />
        <img className="px tree-canopy" src="/scene/canopy.png" alt="" />
        <ol id="experience-results" className="tree-list">
          {shown.map((entry) => (
            <li key={entry.id} className="tree-item" data-dim={!matches(entry, filter) || undefined}>
              <ScrollReveal>
                <span className="tree-branch" aria-hidden="true" />
                <div className="tree-swing">
                  <span className="rope tree-rope" aria-hidden="true" />
                  <span className="rope tree-rope" aria-hidden="true" />
                  <ExperienceCard entry={entry} />
                </div>
                <span className="tree-leaves" aria-hidden="true" />
              </ScrollReveal>
            </li>
          ))}
          <li className="tree-more">
            <Button
              variant="secondary"
              disabled={!ready}
              aria-expanded={expanded}
              aria-controls="experience-results"
              onClick={() => {
                if (expanded) setFilter("all");
                setExpanded(!expanded);
              }}
            >
              {expanded ? "Show less" : `Show ${hidden} more`}
            </Button>
          </li>
        </ol>
        {children}
      </div>
    </>
  );
}
