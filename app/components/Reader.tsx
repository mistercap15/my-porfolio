"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Check, Link2 } from "lucide-react";
import { useMotionPreference } from "./useMotionPreference";
import { Cover } from "./Cover";

export function ReaderArt({ slug }: { slug: string }) {
  const reduced = useMotionPreference();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  return (
    <div ref={ref} className="readerArt">
      <motion.div
        style={reduced ? {} : { rotate, y }}
        whileHover={reduced ? {} : { scale: 1.05 }}
      >
        <Cover slug={slug} />
      </motion.div>
    </div>
  );
}

export function Reader({ children }: { children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const [sections, setSections] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [copy, setCopy] = useState("Copy link");
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: body,
    offset: ["start start", "end end"],
  });
  useEffect(() => {
    const root = body.current!;
    const heads = Array.from(root.querySelectorAll(":scope > h2"));
    setSections(heads.map((h) => h.textContent || ""));
    function track() {
      let current = 0;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top <= innerHeight * 0.32) current = i;
      });
      if (root.getBoundingClientRect().bottom <= innerHeight && heads.length)
        current = heads.length - 1;
      setActive(current);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0 },
    );
    if (!reduced)
      root
        .querySelectorAll(
          ":scope > h2,:scope > pre,:scope > blockquote,:scope > .bullFlow",
        )
        .forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", track);
      observer.disconnect();
    };
  }, [reduced]);
  async function share() {
    try {
      await navigator.clipboard.writeText(location.href.split("#")[0]);
      setCopy("Copied");
    } catch {
      setCopy("Copy unavailable");
    }
    setTimeout(() => setCopy("Copy link"), 2000);
  }
  return (
    <div className="readerGrid">
      <motion.div
        className="readProgress"
        style={{ scaleX: scrollYProgress }}
      />
      <aside>
        <nav aria-label="Article contents">
          {sections.length > 0 && <small>In this article</small>}
          {sections.map((title, i) => (
            <a
              key={i}
              aria-current={active === i ? "location" : undefined}
              href={"#part-" + (i + 1)}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="readerActions">
          <button onClick={share} aria-live="polite">
            {copy === "Copied" ? <Check size={16} /> : <Link2 size={16} />}
            {copy}
          </button>
          <a href="#article-top" aria-label="Back to top">
            <ArrowUp size={17} />
          </a>
        </div>
      </aside>
      <div ref={body} className="readerBody">
        {children}
      </div>
    </div>
  );
}
