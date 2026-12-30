"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MonitorSmartphone,
  Server,
  Database,
  Layers,
  Smartphone,
  Network,
  ChartLine,
  CloudOff,
} from "lucide-react";
import Link from "next/link";
import { useMotionPreference } from "./useMotionPreference";
import "./flow.css";

const paths = [
  {
    title: "Rankings",
    steps: [
      [
        MonitorSmartphone,
        "Web / mobile",
        "Choose March, all sectors and 50 results. Both clients send the same filters. The phone checks a cache keyed by all three values.",
      ],
      [
        Server,
        "Next.js API",
        "The rankings route receives the request and calls the monthly ranking tool over JSON-RPC. Its upstream fetch requests five-minute revalidation.",
      ],
      [
        Network,
        "MCP service",
        "The tool returns structured ranking lists. The dashboard uses the symbols in these rows to look up historical observations.",
      ],
      [
        Database,
        "Local history",
        "The server joins a bundled snapshot by symbol. It adds trend and sample statistics where possible, keeping unmatched rows intact.",
      ],
      [
        Layers,
        "Ranked list",
        "The clients receive enriched JSON. The phone treats the result as fresh for 30 minutes for this exact combination of filters.",
      ],
    ],
  },
  {
    title: "Quotes",
    steps: [
      [
        Smartphone,
        "Watchlist",
        "The phone collects the requested symbols. An empty list disables the query, avoiding a needless quote request.",
      ],
      [
        Server,
        "Quotes API",
        "Next.js splits the comma-separated list, trims each symbol and converts it to uppercase.",
      ],
      [
        Database,
        "Instrument map",
        "A server-side lookup maps each market symbol to the instrument identifier that Upstox expects.",
      ],
      [
        Network,
        "Upstox",
        "A batched read requests the quotes. The broker returns price and volume data under its own instrument keys.",
      ],
      [
        ChartLine,
        "Price view",
        "The API maps results back to symbols. Missing quotes stay absent. The mobile cache considers the response fresh for one minute.",
      ],
    ],
  },
  {
    title: "Scan fallback",
    steps: [
      [
        Smartphone,
        "Mobile scan",
        "Choose a 15-minute pattern scan. TanStack Query keeps that interval separate from hourly and daily scans.",
      ],
      [
        Network,
        "Live board",
        "The app requests the selected timeframe from the live board. A successful response goes straight back to the app. Here we trace a timeout.",
      ],
      [
        CloudOff,
        "Timeout",
        "After eight seconds the first request times out. The mobile wrapper switches to the dashboard for a second attempt.",
      ],
      [
        Server,
        "Dashboard",
        "The fallback request has a 30-second timeout and omits the timeframe. A deployed route may return a daily snapshot. A missing route ends the request with an error.",
      ],
      [
        Layers,
        "Source label",
        "On success the wrapper marks the result as coming from the dashboard. The mobile UI can distinguish the fallback from a fresh live-board response.",
      ],
    ],
  },
] as const;

export default function BullFlow({ project = false }: { project?: boolean }) {
  const [route, setRoute] = useState(0);
  const [step, setStep] = useState(0);
  const reduced = useMotionPreference();
  const { steps } = paths[route];
  return (
    <section
      className="bullFlow"
      aria-label="Interactive Bull Desk architecture"
    >
      <div className="flowHead">
        <strong>Trace a request</strong>
        <span>Interactive diagram</span>
      </div>
      <div className="flowChoices">
        {paths.map(({ title }, i) => (
          <button
            key={title}
            aria-pressed={route === i}
            onClick={() => {
              setRoute(i);
              setStep(0);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="flowPath" key={route}>
        {steps.map(([Icon, name], i) => (
          <button
            key={name}
            onClick={() => setStep(i)}
            aria-pressed={i === step}
            data-past={i < step}
          >
            <Icon size={24} />
            {name}
          </button>
        ))}
      </div>
      <div className="flowExplain" aria-live="polite">
        <motion.div
          key={route + "-" + step}
          initial={reduced ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <b>
            0{step + 1} / 05　{steps[step][1]}
          </b>
          <p>{steps[step][2]}</p>
        </motion.div>
        <button onClick={() => setStep((step + 1) % steps.length)}>
          {step === 4 ? "Restart" : "Next step"} <ArrowRight size={16} />
        </button>
      </div>
      {project && (
        <Link href="/blog/bull-desk-architecture">
          Read the architecture breakdown <ArrowRight size={18} />
        </Link>
      )}
    </section>
  );
}
