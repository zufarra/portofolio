import { profile } from "@/lib/editorial-content";
import { ButtonLink } from "@/components/button-link";
import { HeroScene } from "@/components/hero-scene";
import { withDots } from "@/lib/text";

export default function HomePage() {
  return (
    <main id="main" className="home">
      <HeroScene />
      <section className="wrap home-copy" aria-labelledby="hero-name">
        <h1 id="hero-name">{profile.name}</h1>
        <p className="title-s home-role">{withDots(profile.headline)}</p>
        <p className="lead">{profile.introduction}</p>
        <div className="home-actions">
          <ButtonLink href="/projects">See my projects</ButtonLink>
          <ButtonLink variant="secondary" href="/experience">
            See my experience
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
