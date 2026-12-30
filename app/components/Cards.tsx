"use client";
import { useMotionPreference } from "./useMotionPreference";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "../../lib/data";
export type PostSummary = Pick<
  BlogPost,
  "title" | "slug" | "date" | "tags" | "readTime" | "excerpt"
>;

function Cover({ index }: { index: number }) {
  const n = index % 4;
  return (
    <div className="printCover" aria-hidden>
      <svg
        viewBox="0 0 200 132"
        fill="none"
        stroke="#19181b"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        {n === 0 &&
          [38, 19, 0].map((y, i) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path
                fill={["#232126", "#fff9ef", "#9f8cff"][i]}
                d="M29 48L100 15L171 48L100 81Z"
              />
              {i === 2 && (
                <ellipse cx="100" cy="48" rx="22" ry="10" fill="#221f27" />
              )}
            </g>
          ))}
        {n === 1 && (
          <>
            <path
              strokeWidth="9"
              d="M44 34H130Q156 34 156 66T130 98H44Q18 98 18 66T44 34Z"
            />
            {[44, 100, 156].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={i === 1 ? 98 : 34} r="20" fill="#fff8e8" />
                <circle cx={x} cy={i === 1 ? 98 : 34} r="8" fill="#171715" />
              </g>
            ))}
          </>
        )}
        {n === 2 &&
          [0, 1].map((i) => (
            <g
              key={i}
              transform={`translate(${i ? 112 : 39} 18) rotate(${i ? 14 : -14} 25 48)`}
            >
              <rect x="4" y="4" width="51" height="94" rx="10" fill="#171715" />
              <rect
                width="51"
                height="94"
                rx="10"
                fill={i ? "#ffe278" : "#fffaf0"}
              />
              <path
                d="M18 7h15M16 86h19M28 31L15 47l19 0-12 15"
                strokeLinecap="round"
              />
            </g>
          ))}
        {n === 3 && (
          <>
            <path d="M18 49h62M-5 67h102M23 85h56" strokeWidth="7" />
            <circle cx="119" cy="66" r="51" fill="#fff8e6" />
            <circle
              cx="119"
              cy="66"
              r="42"
              strokeDasharray="3 8"
              strokeWidth="9"
            />
            <path d="M111 58l36-17-22 33-13-1Z" fill="#ff5428" />
            <circle cx="119" cy="66" r="8" fill="#171715" />
          </>
        )}
      </svg>
    </div>
  );
}

export function BlogCards({ posts }: { posts: PostSummary[] }) {
  const reduced = useMotionPreference();
  return (
    <section id="blog" className="wrap blockSection">
      <h2>
        Blog<i>.</i>
      </h2>
      <div className="readingGrid">
        {posts.map((post, i) => (
          <motion.a
            key={post.slug}
            href={"/blog/" + post.slug}
            initial={reduced ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.58, ease: [0.2, 0.75, 0.25, 1] }}
          >
            <Cover index={i} />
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
