"use client";
import { useMotionPreference } from "./useMotionPreference";
import { motion } from "framer-motion";
import { useScrollSteps } from "./useScrollSteps";
import { useKeyClick } from "./useKeyClick";
import { useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiNuxt,
  SiExpo,
  SiTypescript,
  SiSocketdotio,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiReactquery,
} from "react-icons/si";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";

const tools = [
  {
    category: "Web",
    keys: [
      ["React", SiReact, "ClinicalQ", "clinical-q"],
      ["Next.js", SiNextdotjs, "Bull Desk", "bull-desk"],
      ["Vue.js", SiVuedotjs, "CJ Fallon", "cj-fallon"],
      ["Nuxt", SiNuxt, "Leaving Cert Plus", "leaving-cert-plus"],
    ],
  },
  {
    category: "Mobile",
    keys: [
      ["React Native", SiReact, "Bhagavad Gita", "bhagavad-gita-app"],
      ["Expo", SiExpo, "Zu Chat", "zu-chat"],
      ["TypeScript", SiTypescript, "Bhagavad Gita", "bhagavad-gita-app"],
      ["React Query", SiReactquery, "Bull Desk", "bull-desk"],
    ],
  },
  {
    category: "Backend",
    keys: [
      ["Node.js", SiNodedotjs, "Zu Chat", "zu-chat"],
      ["Express", SiExpress, "Zu Chat", "zu-chat"],
      ["MongoDB", SiMongodb, "Zu Chat", "zu-chat"],
      ["Socket.IO", SiSocketdotio, "Zu Chat", "zu-chat"],
    ],
  },
] as const;

function Keyboard({
  index,
  depth,
  shuffle,
  play,
}: {
  index: number;
  depth: number;
  shuffle: (step: number) => void;
  play: (key: number) => void;
}) {
  const { category, keys } = tools[index];
  const [selected, select] = useState(0);
  const [tool, , project, slug] = keys[selected];
  const reduced = useMotionPreference();
  return (
    <li className="deckLayer" data-depth={depth} inert={depth !== 0}>
      <motion.div
        className="keyboard"
        drag={depth === 0 ? "x" : false}
        dragSnapToOrigin
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.46}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 44) shuffle(info.offset.x < 0 ? 1 : -1);
        }}
      >
        <div className="keyHeading">
          <h3>{category}</h3>
          <small>0{index + 1}</small>
        </div>
        <div
          className="keyTray"
          role="group"
          aria-label={category + " technologies"}
        >
          {keys.map(([name, Icon], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={selected === i}
              onClick={() => {
                select(i);
                play(index * 4 + i);
              }}
            >
              <span>
                <Icon aria-hidden />
                {name}
              </span>
            </button>
          ))}
        </div>
        <Link href={"/work/" + slug} aria-label={tool + " in " + project}>
          <motion.span
            key={tool}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
          >
            <small>{tool} in</small>
            {project}
          </motion.span>
          <ArrowUpRight />
        </Link>
      </motion.div>
    </li>
  );
}

export function SkillDeck() {
  const {
    index: active,
    choose: setActive,
    ref,
    step: shuffle,
    reduced,
  } = useScrollSteps(tools.length);
  const { muted, toggle, click } = useKeyClick();
  return (
    <section ref={ref} id="stack">
      <div className="stack wrap">
        <div className="deckMenu">
          <h2>
            Tech <em>stack</em>
            <i>.</i>
          </h2>
          <p>Scroll or swipe to shuffle. Press a key to explore a project.</p>
          <div
            className="deckTabs"
            role="group"
            aria-label="Choose a tech stack"
          >
            {tools.map(({ category }, i) => (
              <button
                key={category}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                <span />
                {category}
              </button>
            ))}
          </div>
          <div className="deckControls">
            <button onClick={() => shuffle(-1)} aria-label="Previous stack">
              <ArrowLeft size={20} />
            </button>
            <small aria-live="polite">0{active + 1} / 03</small>
            <button onClick={() => shuffle(1)} aria-label="Next stack">
              <ArrowRight size={20} />
            </button>
            <button
              className="soundSwitch"
              aria-label="Key sounds"
              aria-pressed={!muted}
              onClick={toggle}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}{" "}
              {muted ? "Muted" : "Sound on"}
            </button>
          </div>
        </div>
        <motion.ul
          className="keyboards"
          initial={reduced ? false : { opacity: 0, y: 52, rotate: 6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ type: "spring", stiffness: 110, damping: 19 }}
        >
          {tools.map(({ category }, i) => (
            <Keyboard
              key={category}
              index={i}
              depth={(i - active + tools.length) % tools.length}
              shuffle={shuffle}
              play={click}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
