export function Graduation() {
  return (
    <svg className="gradScene" viewBox="0 0 440 300" fill="none" aria-hidden>
      <circle cx="220" cy="150" r="137" fill="#ffe296" />
      <circle
        cx="220"
        cy="150"
        r="123"
        stroke="#f7ab37"
        strokeDasharray="2 7"
        strokeWidth="8"
      />
      <ellipse cx="220" cy="267" rx="90" ry="8" fill="#bc5b22" opacity=".24" />
      {Array.from({ length: 16 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${220 + Math.cos((i * Math.PI) / 8) * 192} ${150 + Math.sin((i * Math.PI) / 8) * 125}) rotate(${i * 49})`}
        >
          <path
            className="confetti"
            style={{ animationDelay: i * 0.045 + "s" }}
            fill={["#ff5624", "#a68aff", "#259875", "#222039"][i % 4]}
            d={
              i % 3
                ? "M-3 -8h6V8h-6z"
                : "M0 -16Q2 0 14 0Q1 2 0 16Q-2 1 -14 0Q-1 -1 0 -16"
            }
          />
        </g>
      ))}
      <g className="capFloat">
        <g
          className="capToss"
          stroke="#171725"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <path fill="#363452" d="M123 120L135 206Q220 257 305 206L317 120Z" />
          <path
            fill="#201f35"
            stroke="none"
            d="M126 135L132 166L220 206L307 168L313 136Z"
          />
          <path
            d="M144 180l3 19q23 14 50 18"
            stroke="#827fa9"
            strokeLinecap="round"
          />
          <path fill="#292740" d="M48 112v10l172 70 172-70v-10" />
          <path fill="#514e78" d="M48 112L220 43l172 69-172 69Z" />
          <path d="M74 112L220 54l146 58" stroke="#9894c1" strokeWidth="3" />
          <path d="M220 112L342 146v18" stroke="#ffb729" strokeWidth="7" />
          <ellipse cx="220" cy="111" rx="12" ry="7" fill="#ffce45" />
          <g className="tassel">
            <path d="M342 159v45" stroke="#f48115" strokeWidth="6" />
            <path
              fill="#ffad1d"
              d="M342 187q-12 5-14 46q14 6 28 0-2-41-14-46Z"
            />
            <path d="M342 201v30" stroke="#ffe488" />
            <circle cx="342" cy="186" r="8" fill="#ffda56" />
          </g>
        </g>
      </g>
    </svg>
  );
}
