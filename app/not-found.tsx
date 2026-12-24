import { RouteLink as Link } from "@/components/route-link";
import { PageWorld } from "@/components/page-world";

export default function NotFound() {
  return (
    <PageWorld
      world="tree"
      compact
      header={
        <>
          <p className="scenic-kicker">404</p>
          <h1>This path doesn&apos;t go anywhere</h1>
        </>
      }
    >
      <p className="page-lead">The page might have moved, or the address has a typo.</p>
      <div className="home-actions" style={{ justifyContent: "flex-start" }}>
        <Link href="/" className="btn btn-ink">
          back home
        </Link>
        <Link href="/projects" className="btn btn-paper">
          see projects
        </Link>
      </div>
    </PageWorld>
  );
}
