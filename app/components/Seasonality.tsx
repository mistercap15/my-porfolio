"use client";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { CodeXml, ChartCandlestick, Monitor, Smartphone } from "lucide-react";
import { useMotionPreference } from "./useMotionPreference";
import "./terminal.css";

const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const stocks = ["A", "B", "C", "D"].map((symbol, s) => ({
  symbol,
  returns: months.map((_, m) =>
    Array.from({ length: 5 }, (_, y) =>
      Math.round(
        3 * Math.sin(m * 2 + s * 4 + y * 1.7) + 2 * Math.cos(m * 1.4 + s * 3.9),
      ),
    ),
  ),
}));
function mean(values: number[]) {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}
function pct(n: number) {
  return (n > 0 ? "+" : "") + n.toFixed(1) + "%";
}
function candles(change: number, seed: number) {
  // Synthetic sessions start at 100 and close at the selected 2025 return.
  const price = (i: number) =>
    100 +
    (change * i) / 20 +
    Math.sin((Math.PI * i) / 20) *
      (1.3 * Math.sin(i * 0.48 + seed) + 0.7 * Math.cos(i * 2.9 + seed));
  return Array.from({ length: 20 }, (_, i) => {
    const open = price(i),
      close = price(i + 1);
    return {
      open,
      close,
      high: Math.max(open, close) + 0.5 + 0.28 * Math.sin(i + seed),
      low: Math.min(open, close) - 0.5 + 0.28 * Math.cos(i + seed),
    };
  });
}
function Sessions({ change, seed }: { change: number; seed: number }) {
  const [pos, set] = useState(19);
  const bars = candles(change, seed);
  const max = Math.max(...bars.map((b) => b.high)),
    min = Math.min(...bars.map((b) => b.low));
  const y = (n: number) => 6 + (108 * (max - n)) / (max - min);
  function inspect(e: React.MouseEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    set(
      Math.max(
        0,
        Math.min(19, Math.floor((20 * (e.clientX - r.left)) / r.width)),
      ),
    );
  }
  const current = bars[pos];
  const details = Object.entries(current)
    .map(([k, v]) => k[0].toUpperCase() + " " + v.toFixed(1))
    .join("  ");
  return (
    <div className="sessionPlot">
      <div>
        Day {pos + 1} · {details}
      </div>
      <svg
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        role="slider"
        tabIndex={0}
        aria-label="2025 sample trading session"
        aria-valuemin={1}
        aria-valuemax={20}
        aria-valuenow={pos + 1}
        aria-valuetext={"Day " + (pos + 1) + " " + details}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            set(
              Math.max(
                0,
                Math.min(19, pos + (e.key === "ArrowRight" ? 1 : -1)),
              ),
            );
          }
        }}
        onPointerMove={inspect}
        onClick={inspect}
      >
        {[15, 45, 75, 105].map((h) => (
          <path key={h} d={"M0 " + h + "h400"} stroke="#ffffff20" />
        ))}
        {bars.map((b, i) => (
          <g key={i} color={b.close >= b.open ? "#94edb9" : "#ff936d"}>
            <path
              stroke="currentColor"
              d={"M" + (10 + i * 20) + " " + y(b.high) + "V" + y(b.low)}
            />
            <rect
              fill="currentColor"
              x={5 + i * 20}
              width={10}
              y={y(Math.max(b.open, b.close))}
              height={Math.max(1, Math.abs(y(b.open) - y(b.close)))}
              rx={1.4}
            />
          </g>
        ))}
        <path
          stroke="#ffedac"
          strokeDasharray="3 3"
          d={"M" + (10 + pos * 20) + " 0v120M0 " + y(current.close) + "h400"}
        />
      </svg>
    </div>
  );
}
export default function Seasonality({ switcher }: { switcher?: ReactNode }) {
  const [month, pick] = useState(0),
    [symbol, select] = useState("A"),
    [code, toggle] = useState(false),
    [phone, resize] = useState(false);
  const reduced = useMotionPreference();
  const ranked = [...stocks].sort(
    (a, b) => mean(b.returns[month]) - mean(a.returns[month]),
  );
  const stock = stocks.find((s) => s.symbol === symbol)!;
  const values = stock.returns[month];
  const worst = Math.min(...values);
  return (
    <>
      <div className="sectorPrompt">
        {switcher}
        <h3>
          What if the <em>month</em> matters?
        </h3>
        <p>
          Pick a month to rank four fictional stocks by average return. Select a
          stock to see its best and worst months.
        </p>
        <div className="heatKey">
          Stock {symbol} · 2021–25{" "}
          <span>
            Loss <i /> Gain
          </span>
        </div>
        <div className="monthMap">
          {months.map((name, i) => {
            const avg = mean(stock.returns[i]);
            return (
              <button
                key={name}
                aria-pressed={month === i}
                style={{
                  backgroundColor:
                    avg === 0
                      ? "#fff9e9"
                      : "rgba(" +
                        (avg > 0 ? "31,153,101," : "255,114,62,") +
                        (0.12 + Math.abs(avg) * 0.17) +
                        ")",
                }}
                onClick={() => pick(i)}
              >
                {name}
                <b>{pct(avg)}</b>
              </button>
            );
          })}
        </div>
        <div className="researchNote" aria-live="polite">
          <b>
            Stock {symbol} · {months[month]}
          </b>{" "}
          averaged {pct(mean(values))} and gained in{" "}
          {values.filter((v) => v > 0).length} of 5 years. Its weakest{" "}
          {months[month]} was {2021 + values.indexOf(worst)} ({pct(worst)}).
        </div>
      </div>
      <div className="labDock">
        <motion.div
          layout={reduced ? false : "size"}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="researchDesk"
          data-phone={phone}
        >
          <div className="deskHead">
            <strong>
              Bull Desk<i>.</i>
            </strong>
            <button
              className="deviceKey"
              aria-label={phone ? "Desktop layout" : "Phone layout"}
              onClick={() => resize(!phone)}
            >
              {phone ? <Monitor size={17} /> : <Smartphone size={17} />}
            </button>
            <button aria-pressed={code} onClick={() => toggle(!code)}>
              {code ? <ChartCandlestick size={16} /> : <CodeXml size={16} />}
              {code ? "Chart" : "Code"}
            </button>
          </div>
          <div className="deskLabel">
            {" "}
            {months[month]} · 5-year average <span>Sample data</span>
          </div>
          {ranked.map((s, i) => {
            const avg = mean(s.returns[month]);
            return (
              <motion.button
                layout={reduced ? false : "position"}
                key={s.symbol}
                className="rankLine"
                onClick={() => select(s.symbol)}
                aria-pressed={symbol === s.symbol}
              >
                <span>0{i + 1}</span> Stock {s.symbol}
                <span className="rankBar">
                  <i
                    style={{
                      width: Math.abs(avg) * 16 + "%",
                      background: avg >= 0 ? "#95e8b5" : "#ff9269",
                      [avg >= 0 ? "left" : "right"]: "50%",
                    }}
                  />
                </span>
                {pct(avg)}
              </motion.button>
            );
          })}
          <div className="deskLabel" aria-live="polite">
            Stock {symbol} · {months[month]} 2025 <span>{pct(values[4])}</span>
          </div>
          {code ? (
            <pre tabIndex={0}>
              <code>{`// Stock ${symbol} · ${months[month]} 2021–25
const returns = [${values.join(", ")}]
const average = returns.reduce(
  (sum, n) => sum + n, 0
) / returns.length
// ${pct(mean(values))} average return`}</code>
            </pre>
          ) : (
            <Sessions
              key={symbol + month}
              change={values[4]}
              seed={month + stocks.indexOf(stock)}
            />
          )}
          <div className="deskFoot">
            {values.map((n, i) => (
              <span key={i}>
                {2021 + i}
                <b style={{ color: n < 0 ? "#ffac8f" : "#a2ebbf" }}>{n}%</b>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
