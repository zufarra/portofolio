import type { Metadata } from "next";
import { achievements } from "@/lib/editorial-content";
import { ExperienceList } from "@/components/experience-list";
import { HonorCard } from "@/components/achievement-card";
import { PageWorld } from "@/components/page-world";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work, student organizations, volunteering, and competition achievements of Zufar Romli Amri.",
  alternates: { canonical: absoluteUrl("/experience") },
  openGraph: { title: "Experience — Zufar Romli Amri", url: absoluteUrl("/experience") },
};

export default function ExperiencePage() {
  return (
    <PageWorld
      world="tree"
      header={
        <>
          <p className="scenic-kicker">experience</p>
          <h1>Where I&apos;ve worked, taught, and helped out</h1>
        </>
      }
      ground={
        <section id="achievements" aria-labelledby="achievements-title">
          <div className="section-head">
            <p className="kicker">achievements</p>
            <h2 id="achievements-title">Competitions &amp; awards</h2>
          </div>

          <div className="honor-grid">
            {achievements.map((item, idx) => (
              <HonorCard key={item.id} achievement={item} index={idx} />
            ))}
          </div>
        </section>
      }
    >
      <section aria-label="Experience list">
        <ExperienceList />
      </section>
    </PageWorld>
  );
}
