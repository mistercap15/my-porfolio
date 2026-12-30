"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import { commits } from "../data/history";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 sm:py-24 lg:py-28 relative bg-surface">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="text-xs text-comment">{"// section.04"}</span>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold mt-2">
            <span className="text-cyan">experience</span>
            <span className="text-foreground">()</span>
            <span className="cursor-blink text-green ml-1">_</span>
          </h2>
          <div className="section-separator mt-4" />
          <p className="text-sm text-comment mt-4">
            $ git log --oneline --graph
          </p>
        </motion.div>

        {/* Git log style */}
        <div className="space-y-1">
          {commits.map((commit, i) => (
            <motion.div
              key={commit.hash}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
              className="relative group"
            >
              {/* Git graph line */}
              <div className="flex gap-4">
                {/* Graph visualization */}
                <div className="flex flex-col items-center shrink-0 w-8">
                  <div
                    className={`w-3 h-3 rounded-full ${commit.dotColor} ring-2 ring-background z-10 group-hover:scale-125 transition-transform`}
                  />
                  {i < commits.length - 1 && (
                    <div className="w-px flex-1 bg-border" />
                  )}
                </div>

                {/* Commit content */}
                <div className="bg-background border border-border rounded-lg p-5 mb-4 flex-1 group-hover:border-green/20 transition-colors">
                  {/* Commit header */}
                  <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
                    <span className="text-yellow font-mono">
                      {commit.hash}
                    </span>
                    <span className="text-muted">|</span>
                    <span className={`${commit.color}`}>
                      ({commit.branch})
                    </span>
                    <span className="text-muted">|</span>
                    <span className="text-comment">{commit.date}</span>
                  </div>

                  {/* Role & company */}
                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg">
                    <span className="text-foreground">{commit.role}</span>
                    <span className="text-muted"> @ </span>
                    <span className={commit.color}>{commit.company}</span>
                  </h3>

                  {/* Commit message */}
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {commit.message}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {commit.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 bg-surface border border-border rounded-sm text-comment"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-6 ml-12 text-xs text-comment"
        >
          {"// "}End of git log — {commits.length} commits shown
        </motion.div>
      </div>
    </section>
  );
}
