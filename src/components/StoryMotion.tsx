"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { desktopEffectsQuery, useMediaQuery } from "./useMediaQuery";

export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: .65 });
  const reduced = useReducedMotion();
  const number = useMotionValue(value);
  const formatted = useTransform(number, (latest) => `${Math.round(latest)}%`);
  useEffect(() => {
    if (!inView || reduced) {
      number.set(value);
      return;
    }
    number.set(0);
    const controls = animate(number, value, { duration: 1.35, ease: [.16, 1, .3, 1] });
    return () => controls.stop();
  }, [inView, number, reduced, value]);
  return <><span className="sr-only">{value}%</span><motion.span ref={ref} aria-hidden="true">{formatted}</motion.span></>;
}

export function WorkflowConnector() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 53%"] });
  const pathLength = useSpring(scrollYProgress, { stiffness: 145, damping: 30 });
  const circuit = "M100 25 C150 25 145 10 175 10 H225 C255 10 250 25 300 25 S345 10 375 10 H425 C455 10 450 25 500 25 S545 10 575 10 H625 C655 10 650 25 700 25 S745 10 775 10 H825 C855 10 850 25 900 25";
  return (
    <div ref={ref} className="workflow-connector" aria-hidden="true">
      <svg viewBox="0 0 1000 32" preserveAspectRatio="none" fill="none">
        <path d={circuit} stroke="#3a4870" vectorEffect="non-scaling-stroke" />
        <motion.path d={circuit} stroke="#a5ebff" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength: reduced ? 1 : pathLength }} />
        {[100, 300, 500, 700, 900].map((x) => <circle key={x} cx={x} cy="25" r="4" fill="#a5ebff" />)}
      </svg>
    </div>
  );
}

const tiltSpring = { stiffness: 245, damping: 25, mass: .55 };

export function SpotlightCard({ children, className, id }: { children: ReactNode; className: string; id: string }) {
  const motionEnabled = useMediaQuery(desktopEffectsQuery);
  const pitch = useSpring(0, tiltSpring);
  const yaw = useSpring(0, tiltSpring);
  const x = useSpring(50, tiltSpring);
  const y = useSpring(50, tiltSpring);
  const locationX = useTransform(x, (value) => `${value}%`);
  const locationY = useTransform(y, (value) => `${value}%`);
  const cardStyle = { rotateX: pitch, rotateY: yaw, transformPerspective: 850, "--spot-x": locationX, "--spot-y": locationY };
  const track = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const left = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100));
    const top = Math.max(0, Math.min(100, (event.clientY - rect.top) / rect.height * 100));
    x.set(left);
    y.set(top);
    pitch.set((50 - top) * .13);
    yaw.set((left - 50) * .13);
  };
  return (
    <motion.article
      className={`${className} spotlight-card`} id={id} tabIndex={-1}
      style={motionEnabled ? cardStyle : undefined}
      onPointerMove={motionEnabled ? track : undefined} onPointerLeave={motionEnabled ? () => { pitch.set(0); yaw.set(0); } : undefined}
    >
      {children}
    </motion.article>
  );
}
