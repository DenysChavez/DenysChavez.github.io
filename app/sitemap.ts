import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { origin, projectPath } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...projects.map(({ slug }) => ({ url: origin + projectPath(slug, true) })),
  ];
}
