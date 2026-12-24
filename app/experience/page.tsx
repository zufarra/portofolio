import type { Metadata } from "next";
import { achievements } from "@/lib/editorial-content";
import { ExperienceList } from "@/components/experience-list";
import { Award } from "@/components/achievement-card";
import { Board } from "@/components/board";
import { SiteFooter } from "@/components/site-shell";
import { absoluteUrl, socialImage } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work, student organizations, volunteering, and competition achievements of Zufar Romli Amri.",
  alternates: { canonical: absoluteUrl("/experience") },
  openGraph: { title: "Experience — Zufar Romli Amri", url: absoluteUrl("/experience"), images: [socialImage] },
};

export default function ExperiencePage() {
  return (
    <div className="page page-tree">
      <main id="main">
        <div className="wrap">
          <h1 className="title-page">Where I&apos;ve contributed</h1>
        </div>
        <ExperienceList>
          <section id="achievements" className="awards" aria-labelledby="achievements-title">
            <Board>
              <h2 id="achievements-title" className="title-m">
                Selected Achievements
              </h2>
              <div className="awards-grid">
                {achievements.map((item) => (
                  <Award key={item.id} achievement={item} />
                ))}
              </div>
            </Board>
          </section>
        </ExperienceList>
      </main>
      <SiteFooter />
    </div>
  );
}
