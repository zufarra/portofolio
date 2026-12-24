import type { Metadata } from "next";
import {
  ctfCompetitions,
  ctfWriteupsUrl,
  projects,
  type PortfolioProject,
} from "@/lib/editorial-content";
import { RouteLink as Link } from "@/components/route-link";
import { ProjectMedia } from "@/components/project-media";
import { TechTags } from "@/components/tech-tags";
import { PageWorld } from "@/components/page-world";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Icon } from "@/components/icons";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web and mobile software projects by Zufar Romli Amri, with tech stacks, documentation, and case studies.",
  alternates: { canonical: absoluteUrl("/projects") },
  openGraph: {
    title: "Projects — Zufar Romli Amri",
    url: absoluteUrl("/projects"),
  },
};

function ProjectTile({
  project,
  eager,
  index,
}: {
  project: PortfolioProject;
  eager: boolean;
  index: number;
}) {
  const source = project.links[0];
  return (
    <ScrollReveal delay={index * 75} className="project-tile-wrap">
      <article className="project-tile">
        <div className="project-tile-media">
          <ProjectMedia
            initials={project.initials}
            label={project.category}
            media={project.cover}
            tone={project.tone}
            eager={eager}
          />
        </div>

        <div className="project-tile-body">
          <div className="bento-head">
            <h2>
              <Link href={`/projects/${project.slug}`} className="project-tile-link">
                {project.title}
              </Link>
            </h2>
          </div>

          <p className="project-tile-summary">{project.summary}</p>

          <div className="project-tile-footer">
            <TechTags items={project.technologies} />
            {source && (() => {
              const isFigma = source.url.includes("figma.com");
              const label = isFigma ? "Prototype" : "GitHub";
              return (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-github tile-github"
                  aria-label={`${label} for ${project.title} (opens in a new tab)`}
                >
                  <Icon name={isFigma ? "figma" : "github"} size={14} />
                  <span>{label}</span>
                </a>
              );
            })()}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

function CtfEntry({ ctf }: { ctf: (typeof ctfCompetitions)[number] }) {
  return (
    <li className="ctf-item" data-tier={ctf.tier}>
      <strong className="ctf-name">{ctf.name}</strong>
      <span className="ctf-meta">
        <span className="ctf-stage">{ctf.stage}</span>
        <span className="ctf-year">{ctf.year}</span>
      </span>
    </li>
  );
}

/** Columns left empty in the last row of three; the shelf fills them. */
const emptyColumns = (3 - (projects.length % 3)) % 3;

/** Placings hang as banners; the remaining entries share one notice board. */
function CtfArchive() {
  const placed = ctfCompetitions.filter((ctf) => ctf.tier !== "qualifier");
  const entered = ctfCompetitions.filter((ctf) => ctf.tier === "qualifier");
  return (
    <section aria-labelledby="ctf-archive-title">
      <div className="ctf-archive-head">
        <div>
          <p className="kicker">ctf archive</p>
          <h2 id="ctf-archive-title">Capture the Flag &amp; Writeups</h2>
          <p className="ctf-archive-note">
            {ctfCompetitions.length} national and international CTF competitions I&apos;ve competed in. Selected writeups and certificates are collected in the shared Drive folder.
          </p>
        </div>
        <a
          href={ctfWriteupsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-leaf ctf-drive-btn"
        >
          <Icon name="folder" size={18} />
          <span>Open Writeups</span>
          <Icon name="external" size={15} />
        </a>
      </div>

      <ul className="ctf-banners" aria-label="CTF finals and awards">
        {placed.map((ctf) => (
          <CtfEntry key={ctf.name} ctf={ctf} />
        ))}
      </ul>
      <ul className="ctf-list board" aria-label="CTF qualifiers">
        {entered.map((ctf) => (
          <CtfEntry key={ctf.name} ctf={ctf} />
        ))}
      </ul>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <PageWorld
      world="hut"
      header={
        <>
          <p className="scenic-kicker">projects</p>
          <h1>Things I&apos;ve built</h1>
        </>
      }
      ground={<CtfArchive />}
    >
      <section aria-labelledby="projects-grid-title">
        <div className="section-head">
          <p className="kicker">selected work</p>
          <h2 id="projects-grid-title">Software &amp; Product Projects</h2>
        </div>

        <div className="projects-three-grid">
          {projects.map((project, index) => (
            <ProjectTile
              key={project.slug}
              project={project}
              eager={index < 3}
              index={index}
            />
          ))}
          {emptyColumns > 0 && (
            <div className="hut-shelf" data-columns={emptyColumns} aria-hidden="true" />
          )}
        </div>
      </section>
    </PageWorld>
  );
}
