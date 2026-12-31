"use client";
import Ink from "./Ink";
import { useMotionPreference } from "./useMotionPreference";
import {
  motion,
  type MotionValue,
  MotionConfig,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Layers, List } from "lucide-react";
import Link from "next/link";
import { platformFor, workUrl } from "../data/projectNotes";
import { useEffect, useRef, useState } from "react";
import type { Project } from "../../lib/data";
import Trading from "./Trading";
import Career from "./Career";
import { Profile } from "./Profile";
import Postcard from "./Postcard";
import { BlogCards, type PostSummary } from "./Cards";
import Preview from "./Preview";
import Hero, { ReturnNav } from "./Hero";

const papers = [
  "#e1dcff",
  "#ffe1bc",
  "#cdebdc",
  "#ffdbd6",
  "#cfe5ff",
  "#ffe69f",
];

function Work({
  project: p,
  index,
  count,
  progress,
  stacked,
}: {
  project: Project;
  index: number;
  count: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  // Equal grid rows make each project one unit of scroll, including the gap.
  const depth = useTransform(progress, (v) =>
    Math.min(count - 1 - index, v * count - index),
  );
  const scale = useTransform(depth, [0, 0.95, 1.95], [1, 0.945, 0.89]);
  const y = useTransform(
    depth,
    [0, 0.95, 1.95],
    ["0svh", "-2.6svh", "-5.2svh"],
  );
  const opacity = useTransform(depth, [2, 2.9], [1, 0]);
  const zoom = useTransform(depth, [-1, 0, 1], [1.09, 1, 1]);
  const shade = useTransform(depth, [0, 1, 2], [0, 0.07, 0.16]);
  return (
    <div className="workSlot" id={"work-" + p.id}>
      <motion.article
        className="project"
        style={{
          backgroundColor: papers[index % papers.length],
          ...(stacked ? { scale, y, opacity } : {}),
        }}
      >
        {stacked && <motion.div className="shade" style={{ opacity: shade }} />}
        <Link
          href={workUrl(p)}
          tabIndex={-1}
          className="showcase"
          aria-label={"Explore " + p.title}
        >
          <motion.div style={stacked ? { scale: zoom } : {}}>
            <Preview placement="stack" project={p} />
          </motion.div>
        </Link>
        <div className="details">
          <small>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}　 {platformFor(p)}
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
        </div>
      </motion.article>
    </div>
  );
}
function WorkDots({
  projects,
  progress,
}: {
  projects: Project[];
  progress: MotionValue<number>;
}) {
  const [active, setActive] = useState(0);
  const reduced = useMotionPreference();
  useMotionValueEvent(progress, "change", (v) =>
    setActive(
      Math.min(
        projects.length - 1,
        Math.max(0, Math.round(v * projects.length)),
      ),
    ),
  );
  return (
    <div className="workRail">
      <nav aria-label="Selected project navigation">
        {projects.map((project, i) => (
          <button
            key={project.id}
            aria-current={active === i ? "step" : undefined}
            aria-label={`Project ${i + 1} of ${projects.length}, ${project.title}`}
            onClick={(e) => {
              const deck = e.currentTarget.closest(".workDeck");
              if (!deck) return;
              const rect = deck.getBoundingClientRect();
              window.scrollTo({
                top:
                  window.scrollY +
                  rect.top +
                  (rect.height * i) / projects.length -
                  window.innerHeight * 0.12,
                behavior: reduced ? "instant" : "smooth",
              });
            }}
          >
            <span>{project.title}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
function WorkDeck({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const [fits, setFits] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 12%", "end 12%"],
  });
  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    function measure() {
      if (deck)
        setFits(
          deck.offsetHeight / projects.length <= window.innerHeight * 0.95,
        );
    }
    const observer = new ResizeObserver(measure);
    observer.observe(deck);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [projects.length]);
  const stacked = fits && !reduced && projects.length > 1;
  return (
    <div className="workDeck" ref={ref} data-stacked={stacked}>
      {projects.length > 1 && (
        <WorkDots projects={projects} progress={scrollYProgress} />
      )}
      {projects.map((project, index) => (
        <Work
          key={project.id}
          project={project}
          index={index}
          count={projects.length}
          progress={scrollYProgress}
          stacked={stacked}
        />
      ))}
    </div>
  );
}

function WorkIndex({ projects }: { projects: Project[] }) {
  const reduced = useMotionPreference();
  return (
    <div className="workIndex">
      {projects.map((project, i) => (
        <motion.div
          key={project.id}
          initial={reduced ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.035 }}
          viewport={{ once: true }}
        >
          <Link href={workUrl(project)}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            <h3>{project.title}</h3>
            <span className="indexArt" aria-hidden>
              <Preview placement="index" project={project} />
            </span>
            <small>{platformFor(project)}</small>
            <ArrowUpRight />
          </Link>
        </motion.div>
      ))}
    </div>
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
  const [list, setList] = useState(false);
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
        <ReturnNav />
        <section id="projects" className="wrap blockSection">
          <div className="workHeading">
            <h2>
              Selected <Ink stroke="double">work</Ink>
              <i>.</i>
            </h2>
            <div className="workOptions">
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
              <div
                className="viewOptions"
                role="group"
                aria-label="Project layout"
              >
                <button
                  aria-label="Stack view"
                  aria-pressed={!list}
                  onClick={() => setList(false)}
                >
                  <Layers size={19} />
                </button>
                <button
                  aria-label="List view"
                  aria-pressed={list}
                  onClick={() => setList(true)}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>
          <span role="status" className="sr-only">
            {visible.length} projects
          </span>
          {!visible.length && <p>No projects in this category yet.</p>}
          {!!visible.length &&
            (list ? (
              <WorkIndex key={filter} projects={visible} />
            ) : (
              <WorkDeck key={filter} projects={visible} />
            ))}
        </section>
        <Trading />
        <Profile />
        <Career />
        <BlogCards posts={posts} />
        <Postcard />
      </main>
    </MotionConfig>
  );
}
