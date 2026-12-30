const art = [
  "building-scalable-react-applications",
  "redux-to-zustand",
  "react-native-vs-flutter",
  "optimizing-web-performance",
  "bull-desk-architecture",
];
export function Cover({ slug }: { slug: string }) {
  const n = Math.max(0, art.indexOf(slug));
  return (
    <div
      className="printCover"
      style={{
        backgroundColor: [
          "#d9d2ff",
          "#ffaf79",
          "#a6dfc3",
          "#ffda76",
          "#c3dbff",
        ][n],
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 200 132"
        fill="none"
        stroke="#19181b"
        strokeWidth="3"
        strokeLinejoin="round"
      >
        {n === 4 && (
          <>
            <path d="M20 97L67 46L117 85L179 27" strokeWidth="7" />
            {[
              [20, 97],
              [67, 46],
              [117, 85],
              [179, 27],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="13"
                fill={i === 3 ? "#ff6027" : "#fffaf0"}
              />
            ))}
          </>
        )}
        {n === 0 &&
          [38, 19, 0].map((y, i) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path
                fill={["#232126", "#fff9ef", "#9f8cff"][i]}
                d="M29 48L100 15L171 48L100 81Z"
              />
              {i === 2 && (
                <ellipse cx="100" cy="48" rx="22" ry="10" fill="#221f27" />
              )}
            </g>
          ))}
        {n === 1 && (
          <>
            <path
              strokeWidth="9"
              d="M44 34H130Q156 34 156 66T130 98H44Q18 98 18 66T44 34Z"
            />
            {[44, 100, 156].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={i === 1 ? 98 : 34} r="20" fill="#fff8e8" />
                <circle cx={x} cy={i === 1 ? 98 : 34} r="8" fill="#171715" />
              </g>
            ))}
          </>
        )}
        {n === 2 &&
          [0, 1].map((i) => (
            <g
              key={i}
              transform={`translate(${i ? 112 : 39} 18) rotate(${i ? 14 : -14} 25 48)`}
            >
              <rect x="4" y="4" width="51" height="94" rx="10" fill="#171715" />
              <rect
                width="51"
                height="94"
                rx="10"
                fill={i ? "#ffe278" : "#fffaf0"}
              />
              <path
                d="M18 7h15M16 86h19M28 31L15 47l19 0-12 15"
                strokeLinecap="round"
              />
            </g>
          ))}
        {n === 3 && (
          <>
            <path d="M18 49h62M-5 67h102M23 85h56" strokeWidth="7" />
            <circle cx="119" cy="66" r="51" fill="#fff8e6" />
            <circle
              cx="119"
              cy="66"
              r="42"
              strokeDasharray="3 8"
              strokeWidth="9"
            />
            <path d="M111 58l36-17-22 33-13-1Z" fill="#ff5428" />
            <circle cx="119" cy="66" r="8" fill="#171715" />
          </>
        )}
      </svg>
    </div>
  );
}
