import type { Metadata } from "next";
import { projects } from "@/lib/editorial-content";
import { CtfArchive } from "@/components/ctf-archive";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-shell";
import { absoluteUrl, socialImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web and mobile software projects by Zufar Romli Amri, with tech stacks, documentation, and case studies.",
  alternates: { canonical: absoluteUrl("/projects") },
  openGraph: {
    title: "Projects — Zufar Romli Amri",
    url: absoluteUrl("/projects"),
    images: [socialImage],
  },
};

export default function ProjectsPage() {
  return (
    <div className="page page-hut">
      <main id="main">
        <section className="wrap" aria-labelledby="projects-title">
          <h1 className="title-page">Selected work</h1>
          <h2 id="projects-title" className="title-m projects-title">
            Projects &amp; explorations
          </h2>
          <p className="lead section-intro">
            A collection of things I&apos;ve designed, built, and explored, ranging from web and mobile applications to UI/UX prototypes and AI-driven projects.
          </p>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ScrollReveal key={project.slug} delay={(index % 3) * 75}>
                <ProjectCard project={project} eager={index < 3} />
              </ScrollReveal>
            ))}
          </div>
        </section>
        <CtfArchive />
      </main>
      <SiteFooter />
    </div>
  );
}
