import type { MetadataRoute } from "next";
import { workUrl } from "./data/projectNotes";
import { publicPosts, publicProjects } from "../lib/public-content";
import { origin } from "../lib/seo";

export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    publicPosts(),
    publicProjects(),
  ]);
  return [
    { url: origin + "/" },
    ...projects.map((p) => ({ url: origin + workUrl(p) })),
    ...posts.map((p) => ({
      url: origin + "/blog/" + encodeURIComponent(p.slug),
    })),
  ];
}
