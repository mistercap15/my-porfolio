"use client";
import Ink from "./Ink";
import { useMotionPreference } from "./useMotionPreference";
import { Cover } from "./Cover";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "../../lib/data";
export type PostSummary = Pick<
  BlogPost,
  "title" | "slug" | "date" | "tags" | "readTime" | "excerpt"
>;

export function BlogCards({ posts }: { posts: PostSummary[] }) {
  const reduced = useMotionPreference();
  return (
    <section id="blog" className="wrap blockSection">
      <h2>
        <Ink stroke="curve">Blog</Ink>
        <i>.</i>
      </h2>
      <div className="readingGrid">
        {posts.map((post) => (
          <motion.a
            key={post.slug}
            href={"/blog/" + post.slug}
            initial={reduced ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.58, ease: [0.2, 0.75, 0.25, 1] }}
          >
            <Cover slug={post.slug} />
            <div className="articleCopy">
              <small>{post.tags.join(" / ")}</small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </div>
            <div className="articleMeta">
              {post.date}
              <span>{post.readTime}</span>
            </div>
            <span className="openPost">
              <ArrowUpRight />
            </span>
          </motion.a>
        ))}
      </div>
      {!posts.length && <p>New articles are on the way.</p>}
    </section>
  );
}
