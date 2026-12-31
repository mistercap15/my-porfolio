"use client";
import Badge from "./Badge";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useMotionPreference } from "./useMotionPreference";
import { useCallback, useRef, useState } from "react";

export function Socials() {
  return (
    <div className="socials">
      {["GitHub", "LinkedIn", "X"].map((name, i) => (
        <a
          key={name}
          href={
            [
              "https://github.com/mistercap15",
              "https://www.linkedin.com/in/khilan-patel-4417b196/",
              "https://x.com/kachra_seth_404",
            ][i]
          }
        >
          {name}
          <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  );
}
const sections = [
  ["Work", "projects"],
  ["Trading", "trading"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Blog", "blog"],
] as const;

export function ReturnNav() {
  const { scrollY } = useScroll();
  const [shown, show] = useState(false);
  const trigger = useRef(0);
  const target = useRef<HTMLDivElement>(null);
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y < innerHeight * 0.85) {
      show(false);
      trigger.current = y;
      return;
    }
    if (target.current?.matches(":focus-within")) return;
    if (y > trigger.current + 14) {
      show(false);
      trigger.current = y;
    }
    if (y < trigger.current - 48) {
      show(true);
      trigger.current = y;
    }
  });
  return (
    <div ref={target} className="returnNav" data-shown={shown} inert={!shown}>
      <nav
        aria-label="Jump to section"
        onClick={() => show(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") show(false);
        }}
      >
        <a href="#home" aria-label="Back to top">
          <ArrowDown size={16} />
        </a>
        {sections.map(([label, id]) => (
          <a href={"#" + id} key={id}>
            {label}
          </a>
        ))}
        <a href="#contact">Contact</a>
      </nav>
    </div>
  );
}

export default function Hero() {
  const intro = useRef<HTMLElement>(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: intro,
    offset: ["start start", "end start"],
  });
  const first = useTransform(scrollYProgress, [0, 0.65], ["0%", "-20%"]);
  const last = useTransform(scrollYProgress, [0, 0.65], ["0%", "15%"]);
  const lift = useTransform(scrollYProgress, [0, 1], ["0vh", "24vh"]);
  const fade = useTransform(scrollYProgress, [0.18, 0.8], [1, 0]);
  const [trader, setTrader] = useState(false);
  const flip = useCallback(() => setTrader((t) => !t), []);
  const [open, setOpen] = useState(false);
  return (
    <section ref={intro} className="intro wrap" id="home" data-trader={trader}>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <a className="mark" href="#home" aria-label="Khilan Patel home">
          KP<span>.</span>
        </a>
        <nav className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          {sections.map(([label, id]) => (
            <a aria-label={label} key={id} href={"#" + id}>
              <span data-label={label}>{label}</span>
            </a>
          ))}
        </nav>
        <a className="pill" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={18} />
        </a>
        <button
          className="toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <div className="stage">
        <motion.div
          className="identity"
          style={reduced ? {} : { y: lift, opacity: fade }}
        >
          <div className="persona" role="group" aria-label="Explore my work">
            {["Developer", "Trader"].map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={trader === (i === 1)}
                onClick={() => setTrader(i === 1)}
              >
                {trader === (i === 1) && (
                  <motion.span
                    layoutId="persona"
                    transition={{ type: "spring", stiffness: 330, damping: 29 }}
                  />
                )}
                <b>{label}</b>
              </button>
            ))}
          </div>
          <h1>
            <motion.span style={reduced ? {} : { x: first }}>
              <b>Khilan</b>
            </motion.span>{" "}
            <motion.span
              className="lastName"
              style={reduced ? {} : { x: last }}
            >
              <b>
                Patel<i>.</i>
              </b>
              <svg
                aria-hidden="true"
                viewBox="0 0 420 45"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.7, duration: 0.65, ease: "easeInOut" }}
                  d="M5 36Q141 -1 407 9Q299 10 223 33Q320 20 414 27"
                />
              </svg>
            </motion.span>
          </h1>
          <div aria-live="polite" className="personaCopy">
            <motion.p
              key={String(trader)}
              initial={reduced ? false : { opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {trader
                ? "I’m a trader who writes code. I built Bull Desk to study seasonal patterns in Indian stocks."
                : "I’m a software engineer and active trader in India. I build web and mobile apps with React."}
            </motion.p>
          </div>
        </motion.div>
        <Badge flipped={trader} flip={flip} />
      </div>
      <div className="introFoot">
        <a href={trader ? "#trading" : "#projects"}>
          <span>
            <ArrowDown size={19} />
          </span>
          {trader ? "My trading journey" : "Scroll to explore"}
        </a>
        <Socials />
      </div>
    </section>
  );
}
