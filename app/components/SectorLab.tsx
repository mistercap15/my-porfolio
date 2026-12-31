"use client";
import Seasonality from "./Seasonality";
import { useState } from "react";
import { motion } from "framer-motion";
import { CodeXml, ChartNoAxesCombined } from "lucide-react";
import { useMotionPreference } from "./useMotionPreference";

const samples = [
  [2.4, -0.7, -1.1, 0.3, -0.4, -1.2, -0.8, -0.3, -0.6, -0.9],
  [2.4, 0.7, -0.6, 0.4, -0.3, 1.1, -0.5, 0.9, -0.2, -0.7],
  [2.4, 1.5, 1.2, 0.8, 1.6, -0.4, 1.1, 1.8, 1.4, 0.6],
];
const readings = [
  "Only one other stock is up. I’d look for something specific to the company before describing this as a sector move.",
  "Half the group is up and half is down. The stock is still up 2.4%, but there’s no clear direction across the group.",
  "Eight other stocks are rising too. Now I’d compare the sector with the wider market to see how far that pattern extends.",
];

export default function SectorLab() {
  const [sample, setSample] = useState(0);
  const [code, setCode] = useState(false);
  const reduced = useMotionPreference();
  const changes = samples[sample];
  const advancing = changes.filter((change) => change > 0).length;
  const breadth = (advancing / changes.length) * 100;
  const [seasonal, setSeasonal] = useState(true);
  const switcher = (
    <div className="labSwitch" role="group" aria-label="Research example">
      {["Seasonality", "Sector breadth"].map((name, i) => (
        <button
          key={name}
          aria-pressed={seasonal === (i === 0)}
          onClick={() => setSeasonal(i === 0)}
        >
          {name}
        </button>
      ))}
    </div>
  );
  return (
    <div className="wrap sectorLab" id="research">
      {seasonal ? (
        <Seasonality switcher={switcher} />
      ) : (
        <>
          <div className="sectorPrompt">
            {switcher}
            <h3>
              One stock is up <em>2.4%.</em> What about the rest?
            </h3>
            <p>
              When I’m trading, I want to see how many stocks are moving
              together. When I’m coding, I turn that question into a number.
              Change the other nine stocks, then open the code.
            </p>
            <div
              className="sampleChoices"
              role="group"
              aria-label="Sample sector movements"
            >
              {["Isolated", "Mixed", "Broad"].map((name, i) => (
                <button
                  key={name}
                  aria-pressed={sample === i}
                  onClick={() => setSample(i)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="breadthView">
            <div className="breadthTop">
              <small>Sector breadth · Sample data</small>
              <button onClick={() => setCode(!code)} aria-pressed={code}>
                {code ? (
                  <ChartNoAxesCombined size={17} />
                ) : (
                  <CodeXml size={17} />
                )}
                {code ? "Chart" : "Code"}
              </button>
            </div>
            <div className="sectorOutput">
              {code ? (
                <pre tabIndex={0}>
                  <code>
                    <b>const</b> changes = [<br />{" "}
                    {changes.slice(0, 5).join(", ")},
                    <br /> {changes.slice(5).join(", ")}
                    <br />
                    ];
                    <br />
                    <b>const</b> up = changes.filter(x =&gt; x &gt; 0);
                    <br />
                    <b>const</b> pct =<br />
                    {"  "}up.length / changes.length * 100;
                    <br />
                    <i>
                      {"// "}
                      {advancing} of 10 stocks up · {breadth}%
                    </i>
                  </code>
                </pre>
              ) : (
                <div
                  className="sampleBars"
                  role="img"
                  aria-label={
                    "Sample stock changes in percent: " + changes.join(", ")
                  }
                >
                  {changes.map((change, i) => (
                    <div className="sampleTrack" key={i}>
                      <motion.div
                        className="sampleBar"
                        initial={false}
                        animate={{
                          height: Math.abs(change) * 23 + "%",
                          bottom: (change > 0 ? 32 : 32 + change * 23) + "%",
                          backgroundColor: change > 0 ? "#9de7b8" : "#ff946f",
                        }}
                        transition={{ duration: reduced ? 0 : 0.42 }}
                      >
                        <span data-down={change < 0}>
                          {change > 0 ? "+" : ""}
                          {change.toFixed(1)}
                        </span>
                      </motion.div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="breadthResult" aria-live="polite">
              <b>
                {breadth}%<small>{advancing} of 10 up</small>
              </b>
              <p>{readings[sample]}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
