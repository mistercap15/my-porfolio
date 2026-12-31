"use client";
import Seasonality from "./Seasonality";
import BullFlow from "./BullFlow";
import { useMotionPreference } from "./useMotionPreference";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Expand,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import { platformFor, projectNotes, workUrl } from "../data/projectNotes";
import type { Project } from "../../lib/data";
import Preview from "./Preview";

function Chapter({
  section,
  index,
}: {
  section: [string, string];
  index: number;
}) {
  const ref = useRef(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 40%"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [index ? 4 : -4, 0]);
  return (
    <motion.section
      id={"chapter-" + index}
      ref={ref}
      style={reduced ? {} : { y, rotate }}
    >
      <div className="chapterNumber">
        <small>0{index + 1}</small>
        <motion.span style={reduced ? {} : { scaleX: scrollYProgress }} />
      </div>
      <h2>{section[0]}</h2>
      <p>{section[1]}</p>
    </motion.section>
  );
}

function NextProject({ project }: { project: Project }) {
  const ref = useRef(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["36%", "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [18, 6]);
  return (
    <div ref={ref} className="nextFrame">
      <Link href={workUrl(project)} className="nextCase">
        <div>
          <small>
            Next project <ArrowRight />
          </small>
          <h2>
            {project.title}
            <i>.</i>
          </h2>
        </div>
        <motion.div className="upNext" style={reduced ? {} : { y, rotate }}>
          <div className="showcase">
            <Preview placement="next" project={project} />
          </div>
        </motion.div>
      </Link>
    </div>
  );
}

export default function ProjectStory({
  project: p,
  next,
}: {
  project: Project;
  next?: Project;
}) {
  const notes = projectNotes[p.name];
  const ref = useRef(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: reading } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const rotate = useTransform(reading, [0, 0.5, 1], [0, 2, -2]);
  const scale = useTransform(reading, [0, 0.5, 1], [1, 0.945, 1]);
  const caption = notes ? "Interface concept · Sample data" : p.title;
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="progressLine"
        style={{ scaleX: scrollYProgress }}
      />
      <article className="caseIntro" ref={ref}>
        <div className="caseLead">
          <small>
            {platformFor(p)}
            {notes && " / " + notes.topic}
          </small>
          <h1>
            {p.title.split(" ").map((word, i, words) => (
              <span key={i}>
                <motion.span
                  initial={reduced ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.75,
                    ease: [0.17, 0.8, 0.2, 1],
                    delay: i * 0.08,
                  }}
                >
                  {word}
                  {i === words.length - 1 && <i>.</i>}
                </motion.span>{" "}
              </span>
            ))}
          </h1>
          <p>{p.description}</p>
          <div className="tags">
            {p.tech.map((t, i) => (
              <motion.span
                key={t}
                initial={reduced ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.22 + i * 0.06 }}
              >
                {t}
              </motion.span>
            ))}
          </div>
          <div className="bioLinks">
            {notes && (
              <a href="#chapter-0">
                Inside the project <ArrowDown size={18} />
              </a>
            )}
            {p.live?.startsWith("https://") && (
              <a href={p.live}>
                Visit project <ArrowUpRight size={18} />
              </a>
            )}
            {p.github?.startsWith("https://github.com/") &&
              p.github.split("/").filter(Boolean).length > 3 && (
                <a href={p.github}>
                  Repository <ArrowUpRight size={18} />
                </a>
              )}
          </div>
        </div>
        <figure className="casePin">
          <motion.div
            className="previewStage"
            style={reduced ? {} : { rotate, scale }}
          >
            <div className="showcase">
              <Preview placement="detail" project={p} />
            </div>
            <button
              type="button"
              className="openPreview"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
              aria-label={"Expand " + p.title + " preview"}
            >
              <Expand size={19} />
            </button>
          </motion.div>
          <figcaption>{caption}</figcaption>
        </figure>
        {notes && (
          <div className="caseNotes">
            {notes.sections.map((section, i) => (
              <Chapter key={section[0]} section={section} index={i} />
            ))}
          </div>
        )}
      </article>
      {p.name === "bull-desk" && (
        <>
          <section
            className="caseTerminal"
            id="terminal"
            aria-label="Bull Desk research demo"
          >
            <Seasonality />
          </section>
          <BullFlow project />
        </>
      )}
      <dialog
        className="fullPreview"
        onClose={() => setZoom(false)}
        ref={dialog}
        aria-label={p.title + " preview"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="previewHeading">
          {p.title}
          <button
            className="zoomButton"
            type="button"
            aria-pressed={zoom}
            aria-label="Zoom preview"
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="zoomWindow" data-zoom={zoom} tabIndex={zoom ? 0 : -1}>
          <div className="showcase">
            <Preview placement="zoom" project={p} />
          </div>
        </div>
      </dialog>
      {next && <NextProject project={next} />}
    </MotionConfig>
  );
}
