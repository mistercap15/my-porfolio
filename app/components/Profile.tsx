"use client";
import Ink from "./Ink";
import { useMotionPreference } from "./useMotionPreference";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import IndiaClock from "./IndiaClock";
import { SkillDeck } from "./Stack";

export function Profile() {
  const [story, setStory] = useState(true);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-48%"]);
  const reduced = useMotionPreference();
  return (
    <section id="about" ref={ref}>
      <div className="wrap bio">
        <div>
          <h2>
            About <Ink stroke="wave">me</Ink>
            <i>.</i>
          </h2>
          <IndiaClock />
        </div>
        <div className="bioCopy">
          <h3>
            <span>I’m Khilan. I split my time between code and charts</span>
            <i>.</i>
          </h3>
          <div className="storySwitch" role="group" aria-label="About Khilan">
            {["My story", "How I work"].map((label, i) => (
              <button
                key={label}
                aria-pressed={story === (i === 0)}
                onClick={() => setStory(i === 0)}
              >
                {story === (i === 0) && (
                  <motion.span
                    layoutId="storyHighlight"
                    transition={{ type: "spring", stiffness: 350, damping: 32 }}
                  />
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="storyText"
              key={String(story)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {story ? (
                <>
                  <p>
                    After studying Information Technology at Pune University, I
                    started building React apps in 2022. These days I work on
                    enterprise software at Infosys.
                  </p>
                  <p>
                    I’ve also built a mobile reader for the Bhagavad Gita. The
                    project I keep coming back to is Bull Desk. I get to be both
                    the trader asking the questions and the developer building
                    the tools to explore them.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    I start with the task someone needs to finish. In ClinicalQ,
                    that means helping a student find the questions they flagged
                    during a test and review those answers first.
                  </p>
                  <p>
                    From there I build reusable components, connect them to the
                    API and check how the interface behaves on smaller screens.
                    I write about what I learn along the way.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="bioLinks">
            <a href="https://github.com/mistercap15">
              GitHub <ArrowUpRight size={18} />
            </a>
            <a href="#blog">
              Read my blog <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
      <SkillDeck />
      <motion.div className="ticker" style={reduced ? {} : { x }}>
        React ✳ NSE ✳ Next.js ✳ Sector rotation ✳ React Native ✳ Backtesting ✳
        TypeScript
      </motion.div>
    </section>
  );
}
