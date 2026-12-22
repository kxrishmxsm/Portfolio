"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMediaQuery } from "./useMediaQuery";

const chapters = [
  ["top", "Prologue"],
  ["impact", "Impact"],
  ["lab", "Agent lab"],
  ["work", "Fieldwork"],
  ["skills", "Toolkit"],
  ["leadership", "Leadership"],
] as const;

function getCurrentChapter(): number {
  const marker = window.innerHeight * 0.48;
  return chapters.reduce(
    (active, [id], index) => {
      const chapter = document.getElementById(id);
      return chapter && chapter.getBoundingClientRect().top <= marker ? index : active;
    },
    0,
  );
}

export default function ChapterRail() {
  const { scrollY, scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: .002 });
  const reduced = useReducedMotion();
  const hasRail = useMediaQuery("(min-width: 1280px)");
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollY, "change", () => { if (hasRail) setActive(getCurrentChapter()); });
  useEffect(() => {
    if (!hasRail) return;
    const update = () => setActive(getCurrentChapter());
    const initial = requestAnimationFrame(update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(initial);
      window.removeEventListener("resize", update);
    };
  }, [hasRail]);

  return (
    <>
      <motion.div className="film-progress" aria-hidden="true" style={{ scaleX: reduced ? scrollYProgress : smooth }} />
      <nav className="chapter-rail" aria-label="Story chapters">
        <svg className="chapter-track" width="12" height="100%" viewBox="0 0 12 180" preserveAspectRatio="none" aria-hidden="true">
          <path d="M6 1 V179" stroke="#465477" />
          <motion.path d="M6 1 V179" stroke="#a4edff" strokeWidth="2" strokeLinecap="round" style={{ pathLength: reduced ? 1 : smooth }} />
        </svg>
        <ol>
          {chapters.map(([id, label], index) => (
            <li key={id}><a href={`#${id}`} aria-current={active === index ? "location" : undefined}>
              <span className="chapter-dot" aria-hidden="true" /><span className="chapter-label">{`0${index + 1} ${label}`}</span>
            </a></li>
          ))}
        </ol>
      </nav>
    </>
  );
}
