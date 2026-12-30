import type { MetadataRoute } from "next";
import { workUrl } from "./data/projectNotes";
import { publicPosts, publicProjects } from "../lib/public-content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    publicPosts(),
    publicProjects(),
  ]);

  return [
    {
      url: "https://khilan.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://khilan.dev/#projects",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://khilan.dev/#blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projects.map((p) => ({
      url: "https://khilan.dev" + workUrl(p),
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `https://khilan.dev/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "never" as const,
      priority: 0.6,
    })),
  ];
}
