import { publicPosts, publicProjects } from "../lib/public-content";
import Portfolio from "./components/Portfolio";
import "./portfolio.css";
export const dynamic = "force-dynamic";
export default async function Home() {
  const [projects, posts] = await Promise.all([
    publicProjects(),
    publicPosts(),
  ]);
  return (
    <Portfolio
      projects={projects}
      posts={posts.map(({ slug, title, readTime, date, tags, excerpt }) => ({
        slug,
        title,
        readTime,
        date,
        tags,
        excerpt,
      }))}
    />
  );
}
