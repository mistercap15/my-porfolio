import "@fontsource-variable/fraunces/full-italic.css";
import { publicPosts, publicProjects } from "../lib/public-content";
import Portfolio from "./components/Portfolio";
import "./portfolio.css";
import "./scroll.css";
import {
  StructuredData,
  pageMetadata,
  homeTitle,
  homeDescription,
} from "../lib/seo";
export const metadata = pageMetadata("/", homeTitle, homeDescription);
export const revalidate = 300;
export default async function Home() {
  const [projects, posts] = await Promise.all([
    publicProjects(),
    publicPosts(),
  ]);
  return (
    <>
      <StructuredData />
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
    </>
  );
}
