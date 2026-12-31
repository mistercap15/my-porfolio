"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionPreference } from "./useMotionPreference";

const strokes = {
  double: "M5 21Q92 1 242 9Q156 11 115 24Q179 16 227 20",
  curve: "M5 23Q119 -3 243 16",
  wave: "M4 18Q24 5 44 15T84 15T124 15T164 15T204 15T244 15",
};

export default function Ink({
  children,
  stroke = "curve",
}: {
  children: string;
  stroke?: keyof typeof strokes;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["center 94%", "center 62%"],
  });
  const length = useTransform(scrollYProgress, [0, 0.85, 1], [0, 0.96, 1]);
  return (
    <em className="inkWord" ref={ref}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 248 32"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d={strokes[stroke]}
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={reduced ? {} : { pathLength: length }}
        />
      </svg>
    </em>
  );
}
