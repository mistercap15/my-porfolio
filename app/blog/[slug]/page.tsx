import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { publicPosts } from "../../../lib/public-content";
import BlogPostContent from "../../components/BlogPostContent";

const getPosts = cache(publicPosts);
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post Not Found | Khilan Patel" };
  }

  return {
    alternates: { canonical: "/blog/" + post.slug },
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `https://khilan.dev/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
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
  return (
    <BlogPostContent
      post={posts[index]}
      next={posts.length > 1 ? posts[(index + 1) % posts.length] : undefined}
    />
  );
}
