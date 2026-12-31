"use client";
import { ReactEditor, MobileBuild, ComponentLab } from "./RoleDemos";
import { Graduation } from "./Graduation";
import { useScrollSteps } from "./useScrollSteps";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  GitCommitHorizontal,
} from "lucide-react";
import { useState, type CSSProperties } from "react";
import { commits } from "../data/history";

const themes = [
  { Demo: ReactEditor, paper: "#ffd9b6", ink: "#fe531b" },
  { Demo: MobileBuild, paper: "#dcd4ff", ink: "#593da5" },
  { Demo: ComponentLab, paper: "#cce9d6", ink: "#157356" },
  { Demo: Graduation, paper: "#ffe196", ink: "#bd3e1b" },
];

export default function Career() {
  const [visible, setVisible] = useState(false);
  const { index, ref, choose, step, reduced, scrollYProgress } = useScrollSteps(
    commits.length,
  );
  const job = commits[index];
  const next = commits[index + 1];
  const cue = !next
    ? "Scroll to blog"
    : next.branch === "origin/education"
      ? "Scroll to education"
      : "Scroll for next role";
  const { Demo } = themes[index];
  return (
    <section
      id="experience"
      className="recordSection"
      ref={ref}
      style={
        {
          "--tint": themes[index].paper,
          "--ink": themes[index].ink,
        } as CSSProperties
      }
    >
      <div className="recordPin">
        <div className="wrap recordContent">
          <div className="recordTitle">
            <h2>
              Experience<i>.</i>
            </h2>
            {!reduced && (
              <div className="roleGuide">
                <button
                  type="button"
                  onClick={() =>
                    next
                      ? step(1)
                      : document
                          .getElementById("blog")
                          ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <span>
                    <ArrowDown size={17} aria-hidden />
                  </span>
                  {cue}
                </button>
                <div className="roleMeter" aria-hidden>
                  <motion.div style={{ scaleX: scrollYProgress }} />
                </div>
                <small aria-live="polite">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(commits.length).padStart(2, "0")}
                </small>
              </div>
            )}
            <div className="recordButtons">
              <button aria-label="Previous role" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next role" onClick={() => step(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
          <div className="recordGrid">
            <motion.div
              className="codeDemo"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.24}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 38)
                  step(info.offset.x < 0 ? 1 : -1);
              }}
              aria-hidden
            >
              <motion.div
                className={visible ? "typing" : ""}
                onViewportEnter={() => setVisible(true)}
                key={job.hash}
                initial={reduced ? false : { opacity: 0, y: 22, rotate: 4 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
              >
                <Demo />
              </motion.div>
            </motion.div>
            <div aria-live="polite" className="rolePanel">
              <motion.article
                key={job.hash}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <small>
                  {job.branch === "origin/education" ? (
                    <GraduationCap size={19} />
                  ) : (
                    <GitCommitHorizontal size={19} />
                  )}{" "}
                  {job.date}
                </small>
                <h3>{job.company}</h3>
                <h4>{job.role}</h4>
                <p>{job.message}</p>
                <div className="tags">
                  {job.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </motion.article>
            </div>
          </div>
          <div className="trackList" role="group" aria-label="Choose a role">
            {commits.map((j, i) => (
              <button
                key={j.hash}
                aria-pressed={index === i}
                onClick={() => choose(i)}
              >
                <small>0{i + 1}</small>
                {j.company}
                {index === i && (
                  <motion.span
                    layoutId="selectedRecord"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
