import type { MetadataRoute } from "next";
import { projects, experiences } from "@/lib/editorial-content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl(), priority: 1 },
    { url: absoluteUrl("/experience"), priority: 0.9 },
    { url: absoluteUrl("/projects"), priority: 0.9 },
    ...projects.map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}`),
      priority: 0.8,
    })),
    ...experiences.map((entry) => ({
      url: absoluteUrl(`/experience/${entry.id}`),
      priority: 0.6,
    })),
  ];
}
