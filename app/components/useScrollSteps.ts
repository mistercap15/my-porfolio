import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useMotionPreference } from "./useMotionPreference";

export function useScrollSteps(count: number) {
  const [index, set] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const reduced = useMotionPreference();
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!reduced)
      set(Math.min(count - 1, Math.max(0, Math.floor(value * count))));
  });
  function choose(i: number) {
    set(i);
    const track = ref.current;
    if (!track || reduced) return;
    const distance = track.offsetHeight - document.documentElement.clientHeight;
    if (distance <= 0) return;
    const target = (i + 0.5) / count;
    window.scrollTo({
      top:
        window.scrollY + track.getBoundingClientRect().top + distance * target,
      behavior: "instant",
    });
  }
  function step(delta: number) {
    choose((index + delta + count) % count);
  }
  return { index, ref, choose, step, reduced, scrollYProgress };
}
