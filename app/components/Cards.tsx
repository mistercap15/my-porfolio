"use client";
import { useMotionPreference } from "./useMotionPreference";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  GitBranch,
  MonitorSmartphone,
  Gauge,
} from "lucide-react";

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
        Blog<i>.</i>
      </h2>
      <div className="readingGrid">
        {posts.map((post, i) => {
          const Icon = [Layers, GitBranch, MonitorSmartphone, Gauge][i % 4];
          return (
            <motion.a
              key={post.slug}
              href={"/blog/" + post.slug}
              initial={
                reduced ? false : { y: 55, rotate: i % 2 ? 3 : -3, opacity: 0 }
              }
              whileInView={{
                y: 0,
                rotate: 0,
                opacity: 1,
                transition: { duration: 0.6, delay: (i % 2) * 0.08 },
              }}
              viewport={{ once: true, amount: 0.08 }}
              whileHover={reduced ? {} : { y: -7, rotate: i % 2 ? 1 : -1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
            >
              <div className="postTop">
                <span>
                  <Icon />
                  {post.tags[0]}
                </span>
                <ArrowUpRight />
              </div>
              <strong>{post.title}</strong>
              <p>{post.excerpt}</p>
              <small>
                {post.date}　/　{post.readTime}
              </small>
            </motion.a>
          );
        })}
      </div>
      {!posts.length && <p>New articles are on the way.</p>}
    </section>
  );
}
