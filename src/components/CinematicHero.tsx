"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { desktopEffectsQuery, useMediaQuery } from "./useMediaQuery";

export default function CinematicHero({ backdrop, copy, portrait, outro }: { backdrop: ReactNode; copy: ReactNode; portrait: ReactNode; outro: ReactNode }) {
  const target = useRef<HTMLElement>(null);
  const motionEnabled = useMediaQuery(desktopEffectsQuery);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const pictureY = useTransform(scrollYProgress, [0, 1], [0, -95]);
  const pictureScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const colorY = useTransform(scrollYProgress, [0, 1], [0, 145]);
  const fade = useTransform(scrollYProgress, [0, .28, 1], [1, 1, .28]);

  return (
    <section className="hero" aria-labelledby="hero-title" ref={target}>
      <motion.div className="hero-aurora" aria-hidden="true" style={motionEnabled ? { y: colorY, opacity: fade } : undefined}>
        <span /><span />
      </motion.div>
      {backdrop}
      <div className="wrap hero-inner">
        <motion.div className="hero-copy" style={motionEnabled ? { y: copyY, opacity: fade } : undefined}>{copy}</motion.div>
        <motion.div className="hero-shot" style={motionEnabled ? { y: pictureY, scale: pictureScale, opacity: fade } : undefined}>{portrait}</motion.div>
      </div>
      {outro}
    </section>
  );
}
