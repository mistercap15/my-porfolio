import {
  ClipboardCheck,
  BookOpen,
  Bookmark,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  GraduationCap,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import type { Project } from "../../lib/data";

function BullDesk({ id }: { id: string }) {
  const curve =
    "M0 146 L8 141 16 147 28 122 39 127 48 110 56 115 63 103 79 120 92 113 101 127 117 104 122 108 137 75 146 82 163 55 176 71 184 62 197 91 207 88 218 104 230 78 240 83 251 57 258 64 268 36 280 44 292 31 301 51 316 43 331 69 345 57 351 66 368 49 381 54 398 21 410 33 427 14 438 25 454 7";
  return (
    <>
      <div className="trade screen">
        <div className="bar">
          <b>
            <ChartNoAxesCombined />
            Bull Desk
          </b>
          <em>Markets</em>
          <span>Screener</span>
          <span>Watchlist</span>
          <div className="avatar">KP</div>
        </div>
        <div className="balance">NIFTY 50</div>
        <div className="money">
          24,835.40 <em>↗ 0.84%</em>
        </div>
        <div className="period">
          <em>1D</em> 1W　 1M　 3M　 1Y　 All
        </div>
        <svg className="chart" viewBox="-4 -6 470 180">
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="#62f5c1" stopOpacity=".38" />
              <stop offset="1" stopColor="#62f5c1" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[20, 65, 110, 155].map((h) => (
            <path
              key={h}
              d={`M0 ${h}h466`}
              stroke="#ffffff22"
              strokeDasharray="3 4"
            />
          ))}
          <path d={curve + " V174 H0Z"} fill={`url(#${id})`} />
          <path
            d={curve}
            stroke="#65f5bf"
            strokeWidth="2.8"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="454" cy="7" r="10" fill="#65f5bf33" />
          <circle cx="454" cy="7" r="4" fill="#65f5bf" />
        </svg>
        <div className="times">
          9:15 AM<span>11:00 AM</span>
          <span>1:00 PM</span>
          <span>3:00 PM</span>
        </div>
        <div className="stocks">
          {["INFY", "TCS", "ITC"].map((s, i) => (
            <div key={s}>
              {s}
              <em>{["+1.43%", "+3.12%", "+0.75%"][i]}</em>
            </div>
          ))}
        </div>
      </div>
      <div className="deskMobile">
        <div className="status">
          9:41 <span>••• ▰</span>
        </div>
        <b>
          <ChartNoAxesCombined />
          Bull Desk
        </b>
        <div>Stock rankings</div>
        {["RELIANCE", "HDFCBANK", "INFY", "TATAMOTORS", "ITC"].map(
          (symbol, i) => (
            <div key={symbol} className="deskRow">
              <span>0{i + 1}</span>
              {symbol}
              <em>{[98, 95, 92, 89, 86][i]}</em>
            </div>
          ),
        )}
      </div>
    </>
  );
}
function GitaReader() {
  return (
    <div className="mobilePair">
      <div className="phone">
        <div className="status">
          9:41 <span>••• ▰</span>
        </div>
        <b>
          <BookOpen />
          Bhagavad Gita
        </b>
        <div className="search">
          <Search /> Search
        </div>
        {[
          "Arjuna’s Dilemma",
          "Self-Knowledge",
          "Karma Yoga",
          "Divine Wisdom",
          "Renunciation",
        ].map((name, i) => (
          <div className="conversation" key={name}>
            <span className="avatar">{i + 1}</span>
            <div>
              {name}
              <div>{[47, 72, 43, 42, 29][i]} verses</div>
            </div>
          </div>
        ))}
      </div>
      <div className="phone">
        <div className="status">
          9:41 <span>••• ▰</span>
        </div>
        <b>
          Chapter 2 <Bookmark />
        </b>
        <center>VERSE 47</center>
        <div className="verse" lang="sa">
          कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।
          <br />
          मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥
        </div>
        <div className="reading">
          You have the right to act, but never to the fruits of your actions.
        </div>
        <center>←　 47 / 72　 →</center>
      </div>
    </div>
  );
}
function Chat() {
  return (
    <div className="mobilePair">
      <div className="phone">
        <div className="status">
          9:41 <span>••• ▰</span>
        </div>
        <b>
          <MessageCircle />
          Messages
        </b>
        <div className="search">
          <Search /> Search
        </div>
        {["Maya Patel", "Alex Chen", "Priya Shah", "Ravi Joshi", "Sam Lee"].map(
          (name, i) => (
            <div className="conversation" key={name}>
              <span className="avatar">{name[0]}</span>
              <div>
                {name}
                <div>
                  {
                    [
                      "See you then!",
                      "Thanks!",
                      "Typing…",
                      "Saturday at 10?",
                      "Let's catch up",
                    ][i]
                  }
                </div>
              </div>
            </div>
          ),
        )}
      </div>
      <div className="phone">
        <div className="status">
          9:41 <span>••• ▰</span>
        </div>
        <b>
          <span className="avatar">M</span>Maya Patel
        </b>
        <center>Today</center>
        <div className="bubble">Ready for the demo?</div>
        <div className="bubble outgoing">
          Yes! Just finished the last screen.
        </div>
        <div className="bubble">Looks great! Can we meet at 2?</div>
        <div className="bubble outgoing">
          See you then! <Check />
        </div>
        <div className="search">
          Message <Send />
        </div>
      </div>
    </div>
  );
}
function Desktop({ project }: { project: Project }) {
  const clinic = project.name === "clinical-q",
    library = project.name === "cj-fallon";
  const names = clinic
    ? ["Test 01", "Test 02", "Test 03"]
    : library
      ? ["English", "Mathematics", "Science"]
      : ["Biology", "Irish", "Geography"];
  return (
    <div className="screen lightScreen">
      <div className="bar">
        <b>
          {clinic ? (
            <ClipboardCheck />
          ) : library ? (
            <BookOpen />
          ) : (
            <GraduationCap />
          )}
          {project.title}
        </b>
        <Search />
        <div className="avatar">KP</div>
      </div>
      <div className="overview">
        {clinic ? "My tests" : library ? "My bookshelf" : "Study dashboard"}
      </div>
      {clinic ? (
        <>
          <div className="stats">
            {["Attempted", "Flagged", "Skipped"].map((s, i) => (
              <div key={s}>
                {s}
                <b>{[24, 6, 15][i]}</b>
              </div>
            ))}
          </div>
          {names.map((n, i) => (
            <div className="examRow" key={n}>
              <CalendarDays />
              {["12 Apr", "15 Apr", "19 Apr"][i]}
              <b>{n}</b>
              <em>{["Review", "In progress", "Start test"][i]}</em>
            </div>
          ))}
        </>
      ) : (
        <div className="courses">
          {names.map((n, i) => (
            <div key={n}>
              <div className="cover">
                <BookOpen />
                {n}
              </div>
              <b>
                {library ? "Read book" : [72, 48, 86][i] + "% complete"}
                <ChevronRight />
              </b>
              {!library && <progress value={[72, 48, 86][i]} max="100" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default function Preview({
  project: p,
  placement,
}: {
  project: Project;
  placement: "stack" | "index" | "next" | "detail" | "zoom";
}) {
  return (
    <div className={"preview " + p.name} aria-hidden="true">
      {p.name === "bull-desk" ? (
        <BullDesk id={"bull-chart-" + placement} />
      ) : p.name === "zu-chat" ? (
        <Chat />
      ) : p.name === "bhagavad-gita-app" ? (
        <GitaReader />
      ) : ["clinical-q", "leaving-cert-plus", "cj-fallon"].includes(p.name) ? (
        <Desktop project={p} />
      ) : (
        <b>{p.title}</b>
      )}
    </div>
  );
}
