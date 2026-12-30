"use client";
import { useMotionPreference } from "./useMotionPreference";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { platformFor, workUrl } from "../data/projectNotes";
import { useRef, useState } from "react";
import type { Project } from "../../lib/data";
import Career from "./Career";
import { Profile } from "./Profile";
import Postcard from "./Postcard";
import { BlogCards, type PostSummary } from "./Cards";
import Preview from "./Preview";
import Hero from "./Hero";

const reveal = {
  initial: { opacity: 0, y: 45 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 },
};
function Work({
  project: p,
  index,
  last,
}: {
  project: Project;
  index: number;
  last: boolean;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 8%", "start -75%"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [1.14, 1, 1]);
  const turn = index % 2 ? 1 : -1;
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.37, 0.5, 1],
    [turn * 4, 0, 0, last ? 0 : turn * 2.8],
  );
  const size = useTransform(
    scrollYProgress,
    [0, 0.4, 0.5, 1],
    [0.91, 1, 1, last ? 1 : 0.87],
  );
  const shade = useTransform(scrollYProgress, [0.5, 1], [0, last ? 0 : 0.2]);
  const reduced = useMotionPreference();
  return (
    <>
      <div ref={ref} id={"work-" + p.id} className="workAnchor" />
      <motion.article
        className="project"
        style={reduced ? {} : { rotate, scale: size }}
      >
        {!reduced && (
          <motion.div className="shade" style={{ opacity: shade }} />
        )}
        <Link
          href={workUrl(p)}
          tabIndex={-1}
          className="showcase"
          aria-label={"Explore " + p.title}
        >
          <motion.div style={reduced ? {} : { scale }}>
            <Preview project={p} />
          </motion.div>
        </Link>
        <motion.div {...reveal} className="details">
          <small>
            / {String(index + 1).padStart(2, "0")}　 {platformFor(p)}
          </small>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <div className="tags">
            {p.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Link
            className="caseLink"
            href={workUrl(p)}
            aria-label={"Explore " + p.title}
          >
            Explore project <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </motion.article>
    </>
  );
}
export default function Portfolio({
  projects,
  posts,
}: {
  projects: Project[];
  posts: PostSummary[];
}) {
  const { scrollYProgress } = useScroll();
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      platformFor(p).toLowerCase().includes(filter.toLowerCase()),
  );
  return (
    <MotionConfig reducedMotion="user">
      <main className="portfolio">
        <motion.div
          className="progressLine"
          style={{ scaleX: scrollYProgress }}
        />
        <Hero />
        <section id="projects" className="wrap blockSection">
          <div className="workHeading">
            <motion.h2 {...reveal}>
              Selected work<i>.</i>
            </motion.h2>
            <div
              className="workFilters"
              role="group"
              aria-label="Filter projects"
            >
              {["All", "Web", "Mobile"].map((option) => (
                <button
                  key={option}
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <span role="status" className="sr-only">
            {visible.length} projects
          </span>
          {!visible.length && <p>No projects in this category yet.</p>}
          {visible.map((p, i) => (
            <Work
              key={p.id}
              project={p}
              index={i}
              last={i === visible.length - 1}
            />
          ))}
        </section>
        <Profile />
        <Career />
        <BlogCards posts={posts} />
        <Postcard />
      </main>
    </MotionConfig>
  );
}
