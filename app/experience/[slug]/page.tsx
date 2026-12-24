/* eslint-disable @next/next/no-img-element -- Local organization logos. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl, socialImage } from "@/lib/site";
import { RouteLink } from "@/components/route-link";
import { ExperienceCategoryLabel, orgInitials } from "@/components/experience-category";
import { sortedExperiences as experiences } from "@/lib/experience-order";
import { MediaGallery } from "@/components/media-gallery";
import { TechTags } from "@/components/tech-tags";
import { PageWorld } from "@/components/page-world";
import { Icon } from "@/components/icons";

export function generateStaticParams() {
  return experiences.map((entry) => ({ slug: entry.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = experiences.find((item) => item.id === slug);
  if (!entry) return { title: "Experience not found" };
  const title = `${entry.title} · ${entry.organization}`;
  return {
    title,
    description: entry.summary || title,
    alternates: { canonical: absoluteUrl(`/experience/${slug}`) },
    openGraph: {
      title: `${title} — Zufar Romli Amri`,
      description: entry.summary || title,
      url: absoluteUrl(`/experience/${slug}`),
      images: entry.images[0] ? [{ url: absoluteUrl(entry.images[0].src) }] : [socialImage],
    },
  };
}

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = experiences.findIndex((item) => item.id === slug);
  if (index < 0) notFound();
  const entry = experiences[index];
  const prev = index > 0 ? experiences[index - 1] : undefined;
  const next = index < experiences.length - 1 ? experiences[index + 1] : undefined;

  return (
    <PageWorld
      world="tree"
      compact
      header={
        <>
          <RouteLink className="back back-scenic" href="/experience">
            <Icon name="arrow" size={14} style={{ transform: "rotate(180deg)" }} />
            All experience
          </RouteLink>
          <div className="detail-org">
            {entry.logo ? (
              <span
                className="detail-mark detail-mark-logo"
                data-fit={entry.logo.fit ?? "contain"}
                style={{ backgroundColor: entry.logo.bg ?? "#ffffff" }}
              >
                <img src={entry.logo.src} alt={entry.logo.alt} />
              </span>
            ) : (
              <span className="xp-mark detail-mark" data-category={entry.category} aria-hidden="true">
                {orgInitials(entry.organization)}
              </span>
            )}
            <div>
              <p className="detail-org-name">{entry.organization}</p>
              <p className="detail-meta">
                <span className="mono">{entry.period}</span>
                {entry.location && <span>{entry.location}</span>}
                <ExperienceCategoryLabel category={entry.category} />
                {entry.badge && <span className="xp-badge">{entry.badge}</span>}
              </p>
            </div>
          </div>
          <h1>{entry.title}</h1>
        </>
      }
    >
      <div className="case-stream">
              {(entry.overview || entry.summary || (entry.highlights && entry.highlights.length > 0)) && (
                <div className="case-intro-block">
                  {(entry.overview || entry.summary) && (
                    <p className="page-lead">{entry.overview ?? entry.summary}</p>
                  )}
                  {!entry.technologies && entry.highlights && entry.highlights.length > 0 && (
                    <ul className="chips chips-lg">
                      {entry.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {entry.images.length > 0 && (
                <div className="detail-docs wide">
                  <MediaGallery items={entry.images} label={`${entry.organization} photos`} layout="collage" />
                </div>
              )}

              {entry.keyHighlights && entry.keyHighlights.length > 0 && (
                <div
                  className="metric-highlight-grid wide xp-key-highlights"
                  data-count={entry.keyHighlights.length}
                  role="list"
                  aria-label="Key highlights"
                >
                  {entry.keyHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="stat-box metric-box"
                      data-accent={item.accent || undefined}
                      role="listitem"
                    >
                      <span className="stat-value">{item.value}</span>
                      <strong className="stat-label">{item.label}</strong>
                      <p className="stat-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="detail-body">
                {entry.subRoles && entry.subRoles.length > 0 ? (
                  <div className="xp-subroles">
                    {entry.subRoles.map((sub, i) => (
                      <section key={sub.title} className="xp-subrole-sec">
                        <p className="kicker">
                          {String(i + 1).padStart(2, "0")}. {sub.period}
                        </p>
                        <h2>{sub.title}</h2>
                        <p>{sub.overview}</p>
                        <h3>{sub.heading}</h3>
                        <ul className="prose-list">
                          {sub.items.map((item) => (
                            <li key={item.title ?? item.detail}>
                              {item.title ? (
                                <>
                                  <strong>{item.title}:</strong> {item.detail}
                                </>
                              ) : (
                                item.detail
                              )}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                ) : entry.contributions && entry.contributions.length > 0 ? (
                  <section>
                    <h2>{entry.contributionsTitle ?? "Key Contributions"}</h2>
                    <ul className="prose-list">
                      {entry.contributions.map((item) => (
                        <li key={item.title}>
                          <strong>{item.title}:</strong> {item.detail}
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : entry.responsibilities.length > 0 ? (
                  <section>
                    <h2>What I Did</h2>
                    <ul className="prose-list">
                      {entry.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                {(entry.technologies?.length || entry.researchAreas?.length) ? (
                  <section className="xp-stack-split">
                    {entry.technologies && entry.technologies.length > 0 && (
                      <div className="xp-stack-group">
                        <p className="kicker">{entry.technologiesTitle ?? "Tools"}</p>
                        <TechTags items={entry.technologies} />
                      </div>
                    )}
                    {entry.researchAreas && entry.researchAreas.length > 0 && (
                      <div className="xp-stack-group">
                        <p className="kicker">{entry.researchAreasTitle ?? "Knowledge"}</p>
                        <ul className="concept-chips">
                          {entry.researchAreas.map((area) => (
                            <li key={area} className="concept-chip">
                              {area}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </section>
                ) : null}
                {entry.teamDescription && (
                  <section>
                    <h2>Team</h2>
                    <p>{entry.teamDescription}</p>
                  </section>
                )}
                {entry.background && (
                  <section>
                    <h2>Background</h2>
                    <p>{entry.background}</p>
                  </section>
                )}
                {entry.outcomes?.length ? (
                  <section>
                    <h2>Outcomes</h2>
                    <ul className="prose-list">
                      {entry.outcomes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}
              </div>

              <nav className="pager wide" aria-label="Other experience">
                {prev ? (
                  <RouteLink href={`/experience/${prev.id}`} className="pager-link">
                    <span>← Newer</span>
                    <strong>{prev.title}</strong>
                    <small>{prev.organization}</small>
                  </RouteLink>
                ) : (
                  <span />
                )}
                {next ? (
                  <RouteLink href={`/experience/${next.id}`} className="pager-link pager-next">
                    <span>Older →</span>
                    <strong>{next.title}</strong>
                    <small>{next.organization}</small>
                  </RouteLink>
                ) : (
                  <span />
                )}
              </nav>
            </div>
    </PageWorld>
  );
}
