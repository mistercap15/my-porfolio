"use client";
import Ink from "./Ink";
import { useMotionPreference } from "./useMotionPreference";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Avatar } from "./Badge";
import { Socials } from "./Hero";
const email = "khilanpatel15@gmail.com";
export default function Postcard() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 15%"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [12, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const reduced = useMotionPreference();
  const [copy, setCopy] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("Email copied");
    } catch {
      setCopy("Select the address to copy it.");
    }
    setTimeout(() => setCopy(""), 2400);
  }
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + email, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok || String((await response.json()).success) !== "true")
        throw Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <footer id="contact" ref={ref}>
      <div className="wrap">
        <div className="contactGrid">
          <div className="invite">
            <h2>
              Let’s
              <br /> <Ink stroke="double">talk</Ink>
              <i>.</i>
            </h2>
            <p>
              Building a product, exploring market data, or curious about Bull
              Desk? Drop me a line.
            </p>
            <div className="address">
              <a
                href={"mailto:" + email}
                aria-label={email}
                data-copied={copy === "Email copied"}
              >
                <span className="mailWave" aria-hidden="true">
                  {Array.from(email, (letter, i) => (
                    <span key={i} style={{ animationDelay: i * 23 + "ms" }}>
                      {letter}
                    </span>
                  ))}
                  <svg
                    viewBox="0 0 300 16"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <motion.path
                      d="M3 11 Q80 1 158 6 T297 5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={reduced ? false : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </svg>
                </span>
                <ArrowUpRight />
              </a>
              <button onClick={copyAddress} aria-label="Copy email address">
                {copy === "Email copied" ? <Check /> : <Copy />}
              </button>
            </div>
            <span role="status">{copy}</span>
          </div>
          <motion.div className="postcard" style={reduced ? {} : { rotate, y }}>
            <div className="postHead">
              <div>
                <small>To</small>
                <strong>Khilan Patel</strong>
              </div>
              <div className="stamp">
                <Avatar />
                <small>INDIA</small>
                <svg
                  viewBox="0 0 130 80"
                  className="postmark"
                  aria-hidden="true"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                >
                  <circle cx="94" cy="40" r="33" />
                  <circle cx="94" cy="40" r="27" />
                  {[20, 30, 40, 50, 60].map((h) => (
                    <path key={h} d={`M0 ${h}q12 -6 25 0t25 0t25 0`} />
                  ))}
                </svg>
              </div>
            </div>
            <form
              onSubmit={send}
              onChange={() => {
                if (status === "sent" || status === "error") setStatus("idle");
              }}
            >
              <fieldset disabled={status === "sending"}>
                <label>
                  <small>From</small>
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                  />
                </label>
                <label>
                  <small>Email</small>
                  <input
                    name="email"
                    autoComplete="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label>
                  <small>Message</small>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="What are you working on?"
                    required
                  />
                </label>
                <button className="pill" type="submit">
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                      ? "Message sent"
                      : "Send message"}
                  {status === "sent" ? <Check size={18} /> : <Send size={18} />}
                </button>
              </fieldset>
              <div role="status">
                {status === "error"
                  ? "Couldn’t send. Try again or email me directly."
                  : status === "sent"
                    ? "Thanks for getting in touch!"
                    : ""}
              </div>
            </form>
          </motion.div>
        </div>
        <div className="introFoot">
          <a href="#home">
            <ArrowUp size={20} />
            Back to top
          </a>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
