import type { PortfolioProject } from "@/lib/editorial-content";
import { ButtonLink } from "./button-link";
import { Icon } from "./icons";
import { ProjectMedia } from "./project-media";
import { TechTags } from "./tech-tags";

/** The whole card opens the project; the source link sits above that click area. */
export function ProjectCard({ project, eager }: { project: PortfolioProject; eager: boolean }) {
  const source = project.links[0];
  const isFigma = source?.url.includes("figma.com");

  return (
    <article className="project-card wood">
      <ProjectMedia
        initials={project.initials}
        label={project.category}
        media={project.cover}
        tone={project.tone}
        eager={eager}
      />
      <div className="project-text">
        <h3 className="title-s">{project.title}</h3>
        <p className="card-summary">{project.summary}</p>
        <TechTags items={project.technologies} />
        <div className="project-links">
          <ButtonLink variant="secondary" href={`/projects/${project.slug}`}>
            See project<span className="sr-only">: {project.title}</span>
          </ButtonLink>
          {source && (
            <a className="link link-icon" href={source.url} target="_blank" rel="noopener noreferrer">
              <Icon name={isFigma ? "figma" : "github"} size={20} />
              <span>{isFigma ? "Prototype" : "GitHub"}</span>
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
