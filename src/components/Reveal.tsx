"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

export default function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [seen, setSeen] = useState(false);
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        data-revealed={seen}
        onViewportEnter={() => setSeen(true)}
        initial={false}
        whileInView={reduced ? undefined : { y: [24, 0], opacity: [0.6, 1] }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
