"use client";
import { useMotionPreference } from "./useMotionPreference";

import {
  animate,
  useMotionValue,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, type PointerEvent } from "react";
import {
  ChartCandlestick,
  IndianRupee,
  ChartPie,
  BellRing,
  ChartNoAxesCombined,
} from "lucide-react";
import { FaNodeJs } from "react-icons/fa";
import { SiApple, SiGithub, SiReact, SiTypescript } from "react-icons/si";

function Mac() {
  return (
    <svg viewBox="0 0 108 112" fill="none">
      <path
        d="M16 9H86L98 20V93L88 103H18L11 93V15Z"
        stroke="white"
        strokeWidth="13"
        strokeLinejoin="round"
        fill="white"
      />
      <g
        stroke="#202125"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M16 12H87L98 22V91L88 103H19V85Z" fill="#a99d89" />
        <path d="M18 86H86V103H18Z" fill="#ccbfa9" />
        <rect x="10" y="9" width="79" height="84" rx="6" fill="#eee4cb" />
        <rect x="19" y="18" width="61" height="48" rx="7" fill="#847d72" />
        <rect x="22" y="21" width="57" height="44" rx="7" fill="#9cd7f7" />
        <path d="M38 34v6m22-6v6M37 48q13 14 26 0M51 79h26" />
        <path d="M23 98h17m5 0h4m5 0h4m5 0h4m5 0h4" strokeWidth="2" />
      </g>
      <SiApple x={18} y={71} width={14} height={14} size={14} color="#242329" />
    </svg>
  );
}

const stickers = [
  { name: "mac", Icon: Mac, angle: -15, drift: -42 },
  { name: "github", Icon: SiGithub, angle: 13, drift: 60 },
  { name: "react", Icon: SiReact, angle: -11, drift: 36 },
  { name: "ts", Icon: SiTypescript, angle: 14, drift: -70 },
  { name: "node", Icon: FaNodeJs, angle: -12, drift: -100 },
];

function Sticker({
  item,
  index,
  progress,
}: {
  item: (typeof stickers)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const { Icon, angle, drift, name } = item;
  const y = useTransform(progress, [0, 1], [0, drift]);
  const rotate = useTransform(progress, [0, 1], [angle, angle * 3]);
  const reduced = useMotionPreference();
  const dragX = useMotionValue(0),
    dragY = useMotionValue(0);
  const lift = useMotionValue(1);
  const tilt = useTransform(dragX, [-180, 180], [-24, 24]);
  const grip = useRef<{ id: number; x: number; y: number } | null>(null);
  function grab(e: PointerEvent<HTMLDivElement>) {
    if (grip.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.lifted = "true";
    dragX.stop();
    dragY.stop();
    grip.current = {
      id: e.pointerId,
      x: e.clientX - dragX.get(),
      y: e.clientY - dragY.get(),
    };
    if (!reduced)
      animate(lift, 1.18, { type: "spring", stiffness: 390, damping: 18 });
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const start = grip.current;
    if (!start || start.id !== e.pointerId) return;
    dragX.set(e.clientX - start.x);
    dragY.set(e.clientY - start.y);
  }
  function drop(e: PointerEvent<HTMLDivElement>) {
    if (grip.current?.id !== e.pointerId) return;
    grip.current = null;
    const sticker = e.currentTarget;
    if (reduced) {
      dragX.jump(0);
      dragY.jump(0);
      delete sticker.dataset.lifted;
      return;
    }
    const spring = {
      type: "spring" as const,
      stiffness: 270,
      damping: 15,
      mass: 0.88,
    };
    animate(lift, 1, { ...spring, damping: 10 });
    const bounce = (value: MotionValue<number>) =>
      animate(value, 0, {
        ...spring,
        velocity: Math.max(-500, Math.min(500, value.getVelocity())),
      });
    Promise.all([bounce(dragX), bounce(dragY)]).then(() => {
      if (!grip.current) delete sticker.dataset.lifted;
    });
  }
  return (
    <motion.div
      className={"sticker decal-" + name}
      style={{ x: dragX, y: dragY, scale: lift, rotate: reduced ? 0 : tilt }}
      onPointerDown={grab}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
      onLostPointerCapture={drop}
    >
      <motion.div style={reduced ? { rotate: angle } : { y, rotate }}>
        <motion.div
          initial={reduced ? false : { scale: 0, rotate: -angle * 3 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 235,
            damping: 14,
            delay: 0.27 + index * 0.105,
          }}
        >
          <motion.div
            className="stickerFace"
            whileHover={reduced ? {} : { rotate: -angle * 1.3, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 380, damping: 14 }}
          >
            <Icon />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

const marketIcons = [
  ChartCandlestick,
  ChartPie,
  IndianRupee,
  BellRing,
  ChartNoAxesCombined,
];
export default function Stickers({ trader }: { trader: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: layer,
    offset: ["start 40%", "end start"],
  });
  return (
    <div className="stickers" ref={layer} aria-hidden="true">
      {stickers.map((item, index) => (
        <Sticker
          key={item.name + trader}
          item={trader ? { ...item, Icon: marketIcons[index] } : item}
          index={index}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
