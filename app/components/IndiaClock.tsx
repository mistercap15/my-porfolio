"use client";
import { useMotionPreference } from "./useMotionPreference";
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sun, Moon } from "lucide-react";

function Digit({ value }: { value: string }) {
  return (
    <span className="digit">
      <motion.span
        key={value}
        initial={{ y: "85%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
      >
        {value}
      </motion.span>
    </span>
  );
}

export default function IndiaClock() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const secondHand = useRef<SVGGElement>(null);
  const [clock, setClock] = useState<Date>();
  const [military, setMilitary] = useState(false);
  const reduced = useMotionPreference();
  useEffect(() => {
    if (!visible) return;
    const update = () => setClock(new Date(Date.now() + 330 * 60000));

    update();
    const timer = setInterval(update, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [visible]);
  const h = clock?.getUTCHours() ?? 0,
    m = clock?.getUTCMinutes() ?? 0,
    s = clock?.getUTCSeconds() ?? 0;
  const hour = military ? h : h % 12 || 12;
  const digits = clock
    ? String(hour).padStart(2, "0") + String(m).padStart(2, "0")
    : "----";
  useEffect(() => {
    if (!visible || reduced) return;
    let frame = 0;
    function sweep() {
      secondHand.current?.setAttribute(
        "transform",
        `rotate(${(Date.now() % 60000) * 0.006} 100 100)`,
      );
      frame = requestAnimationFrame(sweep);
    }
    sweep();
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced]);
  const Icon = h >= 6 && h < 18 ? Sun : Moon;
  return (
    <div className="indiaClock" ref={ref}>
      <motion.div
        className="clockRim"
        initial={reduced ? false : { rotate: -80, scale: 0.8 }}
        whileInView={{ rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 110, damping: 16 }}
      >
        <svg viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="99" fill="#f8f3e5" />
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 6} 100 100)`}
              d={i % 5 ? "M100 8v5" : "M100 7v12"}
              stroke="#232421"
              strokeWidth={i % 5 ? 1.4 : 4}
            />
          ))}
          {[12, 3, 6, 9].map((n, i) => (
            <text
              key={n}
              x={[100, 166, 100, 34][i]}
              y={[42, 107, 173, 107][i]}
              fontSize="21"
              fontWeight="760"
              textAnchor="middle"
            >
              {n}
            </text>
          ))}
          <text
            x="100"
            y="142"
            fontSize="10"
            fontWeight="900"
            textAnchor="middle"
            fill="#ac370d"
          >
            KP.
          </text>
          <g stroke="#1a1a18" strokeLinecap="round">
            <path
              d="M100 106V55"
              strokeWidth="9"
              transform={`rotate(${h * 30 + m * 0.5} 100 100)`}
            />
            <path
              d="M100 109V30"
              strokeWidth="6"
              transform={`rotate(${m * 6 + s * 0.1} 100 100)`}
            />
          </g>
          {visible && clock && (
            <g
              ref={secondHand}
              transform={reduced ? `rotate(${s * 6} 100 100)` : undefined}
            >
              <path d="M100 120V17" stroke="#fd4715" strokeWidth="2.6" />
              <circle cx="100" cy="124" r="5" fill="#fd4715" />
            </g>
          )}
          <circle cx="100" cy="100" r="6" fill="#ff501b" />
          <circle cx="100" cy="100" r="2" />
        </svg>
      </motion.div>
      <div className="clockText">
        <small>
          <Icon size={17} /> India · IST
        </small>
        <time
          aria-label={
            clock
              ? clock.toLocaleTimeString("en-IN", {
                  timeZone: "UTC",
                  hour12: !military,
                })
              : "Loading local time"
          }
        >
          {digits.split("").map((v, i) => (
            <span key={i}>
              {i === 2 && <i>:</i>}
              <Digit value={v} />
            </span>
          ))}
          {!military && <sup>{h >= 12 ? "PM" : "AM"}</sup>}
        </time>
        <button
          type="button"
          onClick={() => setMilitary(!military)}
          aria-label="Use 24-hour clock"
          aria-pressed={military}
        >
          {["12h", "24h"].map((label, i) => (
            <span key={label} data-selected={military === !!i}>
              {label}
            </span>
          ))}
        </button>
      </div>
    </div>
  );
}
