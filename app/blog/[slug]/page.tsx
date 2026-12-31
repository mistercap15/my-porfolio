import { StructuredData, pageMetadata, published } from "../../../lib/seo";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { publicPosts } from "../../../lib/public-content";
import BlogPostContent from "../../components/BlogPostContent";

const getPosts = cache(publicPosts);
export const revalidate = 300;
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);

  if (!post) notFound();
  return pageMetadata(
    "/blog/" + encodeURIComponent(post.slug),
    post.title,
    post.excerpt,
    post.date,
  );
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  return (
    <>
      <StructuredData
        entry={{
          path: "/blog/" + encodeURIComponent(slug),
          title: post.title,
          description: post.excerpt,
          details: {
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: published(post.date),
            keywords: post.tags,
          },
        }}
      />
      <BlogPostContent
        post={posts[index]}
        next={posts.length > 1 ? posts[(index + 1) % posts.length] : undefined}
      />
    </>
  );
}
