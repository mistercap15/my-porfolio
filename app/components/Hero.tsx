"use client";
import Badge from "./Badge";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export function Socials() {
  return (
    <div className="socials">
      {["GitHub", "LinkedIn", "Twitter"].map((name, i) => (
        <a
          key={name}
          href={
            [
              "https://github.com/khilanpatel",
              "https://linkedin.com/in/khilanpatel",
              "https://twitter.com/khilanpatel",
            ][i]
          }
        >
          {name}
          <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  );
}
export default function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section className="intro wrap" id="home">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <a className="mark" href="#home" aria-label="Khilan Patel home">
          KP<span>.</span>
        </a>
        <nav className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#blog">Blog</a>
        </nav>
        <a className="pill" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={18} />
        </a>
        <button
          className="toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <div className="stage">
        <div className="identity">
          <div className="label">
            <svg viewBox="0 0 50 50" width="26" aria-hidden>
              <path
                stroke="currentColor"
                strokeWidth="8"
                d="M25 1v48M1 25h48M8 8l34 34M8 42L42 8"
              />
            </svg>
            Software Engineer
          </div>
          <h1>
            <span>
              <b>Khilan</b>
            </span>{" "}
            <span>
              <b>
                Patel<i>.</i>
              </b>
            </span>
          </h1>
          <p>
            Based in India. I build fast, intuitive web and mobile apps with
            React and React Native.
          </p>
        </div>
        <Badge />
      </div>
      <div className="introFoot">
        <a href="#projects">
          <span>
            <ArrowDown size={19} />
          </span>
          Scroll to explore
        </a>
        <Socials />
      </div>
    </section>
  );
}
