"use client";
import Ink from "./Ink";
import SectorLab from "./SectorLab";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ChartCandlestick,
} from "lucide-react";
import { useMotionPreference } from "./useMotionPreference";
import "./trading.css";

const milestones = [
  {
    date: "May 2026",
    title: "Seeing the whole sector",
    label: "Sector rotation",
    at: 6,
    copy: "When a stock moves, my first question is whether the rest of its sector is moving too. I added sector rotation to the dashboard so I could start with the broader market and then dig into one chart.",
  },
  {
    date: "Aug 2026",
    title: "Away from my desk",
    label: "Native app",
    at: 18,
    copy: "I wanted to check my shortlist without opening the laptop. I rebuilt the phone app in React Native, using the same rankings API as the dashboard. On mobile, the challenge was deciding what could wait until I got back to my desk.",
  },
  {
    date: "Dec 2026",
    title: "The Live Board",
    label: "Live Board",
    at: 32,
    copy: "What changed since I last looked? I built the Live Board to answer that on my phone. I can see which setups are still developing and which have already changed, without opening every chart again.",
  },
];

// Positions are illustrative. The dates mark product milestones, not market returns.
const levels = [
  228, 215, 222, 196, 177, 185, 163, 135, 154, 170, 192, 180, 164, 173, 146,
  117, 125, 103, 90, 62, 85, 102, 129, 118, 148, 157, 132, 113, 124, 112, 85,
  96, 72, 47, 62, 51, 36, 58, 48,
];
const x = (i: number) => 15 + i * 15;

export default function Trading() {
  const [active, select] = useState(0);
  const reduced = useMotionPreference();
  const chart = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: chart,
    offset: ["start 94%", "center 58%"],
  });
  const trendLength = useTransform(scrollYProgress, [0.1, 1], [0, 1]);

  const move = (delta: number) =>
    select((active + delta + milestones.length) % milestones.length);
  return (
    <section id="trading" aria-labelledby="tradeHeading">
      <div className="wrap tradeLayout">
        <div className="tradeIntro">
          <div className="label">
            <ChartCandlestick size={24} /> Trader’s notebook
          </div>
          <h2 id="tradeHeading">
            My trading
            <br />
            <Ink stroke="curve">journey</Ink>
            <i>.</i>
          </h2>
          <p>
            I’ve been trading for six or seven years, trying different
            strategies across commodities, options, futures and crypto.
          </p>
          <p>
            In 2025, I started wondering whether certain stocks did most of
            their climbing in just a few months of the year. Did the same months
            keep showing up?
          </p>
          <p>
            I went back through historical returns and ranked stocks month by
            month. That was the start of <b>Bull Desk</b>. I still work on it
            most days, turning new questions into tools I can use.
          </p>
          <div className="tradeLinks">
            <Link href="/work/bull-desk">
              Explore Bull Desk <ArrowUpRight size={18} />
            </Link>
            <Link href="/blog/bull-desk-architecture">
              How it works <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <motion.div
          className="journalPanel"
          initial={reduced ? false : { opacity: 0, y: 38, rotate: 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.2, 0.8, 0.25, 1] }}
        >
          <div className="journalTop">
            <span>
              Bull Desk <i>/</i> Milestones
            </span>
            <small>Illustrative chart</small>
          </div>
          <div className="buildChart" ref={chart}>
            <svg viewBox="0 0 600 262" aria-hidden="true" fill="none">
              {levels.slice(1).map((end, i) => {
                const start = levels[i];
                const color = start > end ? "#13634f" : "#ea562a";
                return (
                  <motion.g
                    key={i}
                    stroke={color}
                    initial={reduced ? false : { opacity: 0, scaleY: 0.1 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.32, delay: i * 0.018 }}
                  >
                    <path
                      d={`M${x(i)} ${Math.min(start, end) - 7 - (i % 8)} V${Math.max(start, end) + 6 + (i % 11)}`}
                      strokeWidth="2"
                    />
                    <rect
                      x={x(i) - 4.5}
                      y={Math.min(start, end)}
                      width="9"
                      height={Math.abs(start - end)}
                      rx="1"
                      fill={color}
                    />
                  </motion.g>
                );
              })}
              <motion.path
                d={levels
                  .slice(1)
                  .map(
                    (_, i) =>
                      `${i === 0 ? "M" : "L"}${x(i)} ${levels.slice(Math.max(0, i - 4), i + 2).reduce((a, b) => a + b, 0) / Math.min(i + 2, 6) + 26}`,
                  )
                  .join(" ")}
                stroke="#175944"
                strokeWidth="2.2"
                strokeLinejoin="round"
                opacity=".6"
                style={reduced ? {} : { pathLength: trendLength }}
              />
            </svg>
            {milestones.map((note, i) => (
              <button
                type="button"
                key={note.date}
                aria-pressed={i === active}
                aria-label={note.date + " — " + note.label}
                onClick={() => select(i)}
                style={{
                  left: x(note.at) / 6 + "%",
                  top: levels[note.at + 1] / 2.62 + "%",
                }}
              >
                <span>0{i + 1}</span>
              </button>
            ))}
          </div>
          <div className="journalDates">
            {milestones.map((note, i) => (
              <button
                key={note.date}
                aria-pressed={i === active}
                onClick={() => select(i)}
              >
                {note.date}
              </button>
            ))}
          </div>
          <div className="journalNote" aria-live="polite">
            <div className="noteControls">
              <button aria-label="Previous milestone" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next milestone" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
            {milestones.map((item, i) => (
              <motion.div
                className="journalEntry"
                key={item.date}
                aria-hidden={active !== i}
                initial={false}
                animate={{
                  opacity: active === i ? 1 : 0,
                  y: reduced || active === i ? 0 : 10,
                }}
                transition={{ duration: reduced ? 0 : active === i ? 0.3 : 0 }}
              >
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <SectorLab />
    </section>
  );
}
