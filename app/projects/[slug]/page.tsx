import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/editorial-content";
import { RouteLink as Link } from "@/components/route-link";
import { TechTags } from "@/components/tech-tags";
import { MediaGallery } from "@/components/media-gallery";
import { PageWorld } from "@/components/page-world";
import { Icon } from "@/components/icons";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: absoluteUrl(`/projects/${slug}`) },
    openGraph: {
      title: `${project.title} — Zufar Romli Amri`,
      description: project.summary,
      url: absoluteUrl(`/projects/${slug}`),
      images: project.cover
        ? [{ url: absoluteUrl(project.cover.src) }]
        : [{ url: absoluteUrl("/social-preview.png"), width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;
  const cs = project.caseStudy;

  return (
    <PageWorld
      world="hut"
      compact
      header={
        <>
          <Link className="back back-scenic" href="/projects">
            <Icon name="arrow" size={14} style={{ transform: "rotate(180deg)" }} />
            all projects
          </Link>
          <h1>{project.title}</h1>
          {cs && <p className="case-subtitle">{cs.subtitle}</p>}
        </>
      }
    >
      <div className="case-stream">
              <div className="case-intro-block">
                <p className="page-lead">{project.summary}</p>
                <div className="detail-stack">
                  <TechTags items={project.technologies} />
                </div>
                {project.links.length > 0 && (
                  <div className="detail-links">
                    {project.links.map((link) => {
                      const isFigma = link.url.includes("figma.com");
                      const label = isFigma ? "Figma Prototype" : "GitHub";
                      return (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-paper btn-sm"
                        >
                          <Icon name={isFigma ? "figma" : "github"} size={15} />
                          <span>{label}</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {cs ? (
                <>
                  {/* 01. Background & Challenge */}
                  <section className="case-sec">
                    <p className="kicker">01. background &amp; challenge</p>
                    <h2>{cs.background.heading}</h2>
                    {cs.background.intro.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {cs.background.challengesIntro && <p>{cs.background.challengesIntro}</p>}

                    {cs.background.stats?.length ? (
                      <div className="stat-callout-wrap wide">
                        {cs.background.statsBadge && (
                          <p className="stat-badge mono">{cs.background.statsBadge}</p>
                        )}
                        <div className="stat-callout-grid">
                          {cs.background.stats.map((stat) => (
                            <div
                              className="stat-box"
                              data-accent={stat.accent || undefined}
                              key={stat.label}
                            >
                              <span className="stat-value">{stat.value}</span>
                              <strong className="stat-label">{stat.label}</strong>
                              <p className="stat-detail">{stat.detail}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {cs.background.challenges?.length ? (
                      <ul className="prose-list">
                        {cs.background.challenges.map((item) => (
                          <li key={item.title}>
                            <strong>{item.title}:</strong> {item.detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <p>{cs.background.closing}</p>
                  </section>

                  {/* 02. Solution & Implementation / Approach */}
                  <section className="case-sec">
                    <p className="kicker">{cs.solution.kicker ?? "02. solution & implementation"}</p>
                    <h2>{cs.solution.heading}</h2>
                    {cs.solution.intro.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {cs.solution.youtube && (
                      <div className="video-frame wide">
                        <div className="video-ratio">
                          <iframe
                            src={`https://www.youtube.com/embed/${cs.solution.youtube.videoId}?autoplay=0&rel=0`}
                            title={cs.solution.youtube.title}
                            loading="lazy"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    )}

                    <h3>{cs.solution.capabilitiesHeading ?? "Key Capabilities"}</h3>
                    <ul className="prose-list">
                      {cs.solution.capabilities.map((cap) => (
                        <li key={cap.title}>
                          <strong>{cap.title}:</strong> {cap.detail}
                        </li>
                      ))}
                    </ul>

                    {cs.solution.screens?.length ? (
                      <div className="phone-showcase wide">
                        <MediaGallery
                          items={cs.solution.screens}
                          label={`${project.title} screens`}
                          layout={
                            cs.solution.screens.every((s) => s.frame === "phone")
                              ? "phones"
                              : cs.solution.screens.length === 1
                                ? "single"
                                : "grid"
                          }
                        />
                      </div>
                    ) : null}

                    {(cs.solution.approachIntro?.length || cs.solution.steps?.length) ? (
                      <>
                        <h3>{cs.solution.stepsHeading ?? "How It Works"}</h3>
                        {cs.solution.approachIntro?.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {cs.solution.steps?.length ? (
                          <ol className="steps-list wide" data-count={cs.solution.steps.length}>
                            {cs.solution.steps.map((step, i) => (
                              <li key={step.title}>
                                <span className="step-num mono">{String(i + 1).padStart(2, "0")}</span>
                                <div>
                                  <strong>{step.title}</strong>
                                  <p>{step.detail}</p>
                                </div>
                              </li>
                            ))}
                          </ol>
                        ) : null}
                      </>
                    ) : null}

                    {cs.solution.architecture && (
                      <>
                        <h3>System Architecture</h3>
                        <p>{cs.solution.architecture}</p>
                      </>
                    )}
                  </section>

                  {/* 03. My Role & Contribution */}
                  <section className="case-sec">
                    <p className="kicker">03. my role &amp; contribution</p>
                    <h2>{cs.roleSection.heading}</h2>
                    <p>{cs.roleSection.intro}</p>
                    <div className="role-groups wide">
                      {cs.roleSection.groups.map((group) => (
                        <div className="role-card" key={group.title}>
                          <h3>{group.title}</h3>
                          <ul className="prose-list">
                            {group.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 04. Outcome & Learnings */}
                  <section className="case-sec">
                    <p className="kicker">04. outcome &amp; learnings</p>
                    <h2>{cs.outcome.heading}</h2>
                    <p>{cs.outcome.intro}</p>
                    {cs.outcome.introParagraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    <h3>{cs.outcome.resultsHeading ?? "Project Highlights"}</h3>

                    {cs.outcome.metrics?.length ? (
                      <div
                        className="metric-highlight-grid wide"
                        data-count={cs.outcome.metrics.length}
                      >
                        {cs.outcome.metrics.map((metric) => (
                          <div
                            className="stat-box metric-box"
                            data-accent={metric.accent || undefined}
                            key={metric.label}
                          >
                            <span className="stat-value">{metric.value}</span>
                            <strong className="stat-label">{metric.label}</strong>
                            <p className="stat-detail">{metric.detail}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {cs.outcome.highlights?.length ? (
                      <div className="highlights-grid wide">
                        {cs.outcome.highlights.map((item) => (
                          <div className="highlight-card" key={item.title}>
                            <strong>{item.title}</strong>
                            <p>{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {cs.outcome.afterResults?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    <h3>Key Takeaways</h3>
                    {cs.outcome.takeaways.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </section>

                  {/* 05. Contributors */}
                  <section className="case-sec">
                    <p className="kicker">05. contributors</p>
                    <h2>The team behind {project.title}</h2>
                    <div
                      className="contributors-layout wide"
                      data-has-photo={Boolean(cs.contributors.photo) || undefined}
                    >
                      <ul className="contributors-list">
                        {cs.contributors.members.map((member) => (
                          <li key={member.name}>
                            <strong>{member.name}</strong>
                            {member.role && <span>{member.role}</span>}
                          </li>
                        ))}
                      </ul>
                      {cs.contributors.photo && (
                        <MediaGallery
                          items={[cs.contributors.photo]}
                          label={`${project.title} team`}
                          layout="single"
                        />
                      )}
                    </div>
                  </section>
                </>
              ) : (
                <>
                  {project.gallery.length > 0 && (
                    <div className="case-media-inline wide">
                      <MediaGallery
                        items={project.gallery}
                        label={`${project.title} photos`}
                        layout="collage"
                      />
                    </div>
                  )}

                  {project.background && (
                    <section className="case-sec">
                      <h2>Background</h2>
                      <p>{project.background}</p>
                    </section>
                  )}

                  {project.problem && (
                    <section className="case-sec">
                      <h2>Problem &amp; goals</h2>
                      <p>{project.problem}</p>
                      {project.objectives?.length ? (
                        <ul className="prose-list">
                          {project.objectives.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  )}

                  {project.contributions.length > 0 && (
                    <section className="case-sec">
                      <h2>My contributions</h2>
                      <ul className="prose-list">
                        {project.contributions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.implementation?.length ? (
                    <section className="case-sec">
                      <h2>Implementation</h2>
                      {project.implementation.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </section>
                  ) : null}

                  <section className="case-sec">
                    <h2>Tech stack</h2>
                    <ul className="stack-details wide">
                      {project.technologies.map((tech) => (
                        <li key={tech.name}>
                          <TechTags items={[tech]} />
                          {tech.usage && <p>{tech.usage}</p>}
                        </li>
                      ))}
                    </ul>
                  </section>

                  {project.outcomes?.length ? (
                    <section className="case-sec">
                      <h2>Outcomes</h2>
                      <ul className="prose-list">
                        {project.outcomes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {project.contextNote && <p className="note-box">{project.contextNote}</p>}
                    </section>
                  ) : null}
                </>
              )}

              <nav className="pager wide" aria-label="Other projects">
                {prev ? (
                  <Link href={`/projects/${prev.slug}`} className="pager-link">
                    <span>← previous</span>
                    <strong>{prev.title}</strong>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link href={`/projects/${next.slug}`} className="pager-link pager-next">
                    <span>next →</span>
                    <strong>{next.title}</strong>
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            </div>
    </PageWorld>
  );
}
