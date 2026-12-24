import { profile } from "@/lib/editorial-content";
import { HeroScene } from "@/components/hero-scene";
import { RouteLink as Link } from "@/components/route-link";

export default function HomePage() {
  return (
    <main id="main" className="home">
      <HeroScene />
      <section className="home-hero" aria-labelledby="hero-name">
        <p className="home-kicker">computer science · universitas indonesia</p>
        <h1 id="hero-name">{profile.name}</h1>
        <p className="home-role">{profile.headline}</p>
        <p className="home-intro">{profile.introduction}</p>
        <div className="home-actions">
          <Link href="/projects" className="btn btn-ink">
            see my projects
          </Link>
          <Link href="/experience" className="btn btn-paper">
            my experience
          </Link>
        </div>
      </section>
    </main>
  );
}
