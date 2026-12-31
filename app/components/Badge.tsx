"use client";

import { RotateCw } from "lucide-react";
import Stickers from "./Stickers";
import { useLanyard } from "./useLanyard";

export function Avatar() {
  return (
    <svg viewBox="0 0 260 176" aria-hidden="true" className="portrait">
      <g
        stroke="#181716"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          fill="#191919"
          d="M37 189Q39 146 93 141Q118 127 158 141Q213 144 221 189"
        />
        <path fill="#ffbd89" d="M105 112V144Q128 172 150 143V109" />
        <path fill="#191919" d="M106 122L148 123V139Q124 149 106 127Z" />
        <path
          fill="#ffbf8e"
          d="M80 81Q62 69 63 87Q65 104 83 104C96 149 156 149 171 103Q190 104 189 84Q187 72 174 80L171 48 84 47Z"
        />
        <path
          fill="#191919"
          d="M78 85Q57 71 66 51Q55 35 78 30Q75 14 102 18Q117 3 136 17Q164 3 168 26Q192 25 182 50Q193 64 174 82L164 52Q148 64 144 47Q125 61 116 49Q106 65 91 54Z"
        />
        <path
          fill="#fff9ed"
          d="M80 75Q103 70 119 76C123 108 83 110 80 75ZM133 76Q156 70 174 75C169 109 129 107 133 76Z"
        />
        <path
          fill="none"
          d="M120 80Q126 76 133 80M127 88L123 98 129 99M113 110Q126 122 140 108M94 66L106 64M147 64L159 66"
        />
        <path strokeWidth="6" d="M104 83V88M151 83V88" />
        <path
          fill="#f5f4ed"
          d="M96 132L125 159 104 172 79 142ZM155 132L129 159 151 172 174 142Z"
        />
        <path
          stroke="#fff"
          strokeWidth="3"
          d="M125 159V178M62 165L69 160 76 165"
        />
      </g>
    </svg>
  );
}

export default function Badge({
  flipped,
  flip,
}: {
  flipped: boolean;
  flip: () => void;
}) {
  const area = useLanyard(flip);
  return (
    <div className="badgeArea" ref={area}>
      <svg
        className="passOrbit"
        viewBox="0 0 660 580"
        aria-hidden="true"
        fill="none"
      >
        <g stroke="currentColor" strokeDasharray="5 7" strokeWidth="1.4">
          <ellipse
            cx="330"
            cy="290"
            rx="315"
            ry="200"
            transform="rotate(-29 330 290)"
          />
          <ellipse
            cx="330"
            cy="290"
            rx="308"
            ry="195"
            transform="rotate(39 330 290)"
          />
        </g>
        <path
          fill="#ff521c"
          d="M510 40Q513 68 539 70Q513 72 510 101Q507 72 481 70Q507 68 510 40"
        />
        <path
          fill="#171715"
          d="M87 334Q90 354 108 357Q89 359 87 380Q84 359 66 357Q84 354 87 334"
        />
      </svg>
      <Stickers trader={flipped} />
      <svg className="lanyard" aria-hidden="true" width="1" height="1">
        <defs>
          <path data-strap="" id="strap" d="M0 -300L0 0" />
        </defs>
        <g fill="none">
          <use href="#strap" stroke="#c93b0d" strokeWidth="16cqw" />
          <use href="#strap" stroke="#ff5119" strokeWidth="15cqw" />
          <use
            href="#strap"
            stroke="#7d2308"
            opacity=".19"
            strokeDasharray="1 2"
            strokeWidth="16cqw"
          />
        </g>
        <text fill="white" fontSize="6.4cqw" fontWeight="800" dy="2.2cqw">
          <textPath href="#strap" textAnchor="end" startOffset="97%">
            ✳　 KHILAN　 ✳　 KHILAN　 ✳　 KHILAN　 ✳　 KHILAN　 ✳　 KHILAN
          </textPath>
        </text>
      </svg>
      <div className="pass" data-flipped={flipped}>
        <div className="clip" />
        <button
          type="button"
          className="passControl"
          aria-label={flipped ? "Show developer pass" : "Show trader pass"}
          aria-pressed={flipped}
          onClick={(e) => {
            // Pointer releases are handled by the lanyard. Keep keyboard and assistive clicks.
            if (e.detail === 0) flip();
          }}
        />
        <div className="passFlip">
          <div className="passFace passFront" aria-hidden={flipped}>
            <div className="passHeader">
              <b>
                KP<span>.</span>
              </b>
              <span>DEV PASS</span>
            </div>
            <Avatar />
            <div className="passName">Khilan Patel</div>
            <div className="passTitle">Software Engineer</div>
            <div className="passEnd">
              <div className="barcode" />
              KP–01
            </div>
          </div>
          <div className="passFace passBack" aria-hidden={!flipped}>
            <div className="passHeader">
              <b>
                KP<span>.</span>
              </b>
              <span>TRADER PASS</span>
            </div>
            <svg
              className="passMarket"
              viewBox="0 0 260 163"
              fill="none"
              aria-hidden="true"
            >
              {[30, 65, 100, 135].map((y) => (
                <path
                  key={y}
                  d={`M0 ${y}h260`}
                  stroke="#fff3"
                  strokeDasharray="4 5"
                />
              ))}
              {[113, 94, 109, 81, 61, 82, 104, 87, 70, 48, 63, 34, 48].map(
                (y, i) => (
                  <g key={i} transform={`translate(${16 + i * 19} ${y})`}>
                    <g
                      className="tickerCandle"
                      style={{
                        animationDelay: i * 0.09 + "s",
                        color: [2, 5, 6, 10, 12].includes(i)
                          ? "#ff8a5b"
                          : "#9df1b4",
                      }}
                    >
                      <path
                        d="M0 -23V24"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <rect
                        x="-5"
                        y="-14"
                        width="10"
                        height="28"
                        fill="currentColor"
                        rx="1"
                      />
                    </g>
                  </g>
                ),
              )}
              <path
                d="M10 146C65 91 95 157 148 104S212 110 250 57"
                stroke="#ffde95"
                strokeWidth="3"
              />
            </svg>
            <div className="passName">Khilan Patel</div>
            <div className="passTitle">Trader · Bull Desk</div>
            <div className="passEnd">
              <span>Flip back</span>
              <RotateCw />
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="dragHint" onClick={flip}>
        {flipped ? "Dev side" : "Flip me"}
        <svg
          viewBox="0 0 82 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M76 43Q26 52 9 7M6 23L9 6 24 15" />
        </svg>
      </button>
    </div>
  );
}
