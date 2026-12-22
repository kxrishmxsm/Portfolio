"use client";

import { useEffect, useRef } from "react";
import { desktopEffectsQuery } from "./useMediaQuery";

interface Point { x: number; y: number; vx: number; vy: number }

function drawNetwork(ctx: CanvasRenderingContext2D, points: Point[], width: number, height: number, pointer: { x: number; y: number } | null) {
  ctx.clearRect(0, 0, width, height);
  for (const [index, point] of points.entries()) {
    ctx.fillStyle = "rgba(149, 186, 255, .48)";
    ctx.fillRect(point.x, point.y, 2, 2);
    const targets = pointer ? [...points.slice(index + 1), pointer] : points.slice(index + 1);
    for (const target of targets) {
      const distance = Math.hypot(point.x - target.x, point.y - target.y);
      if (distance > 115) continue;
      ctx.strokeStyle = `rgba(112, 153, 255, ${0.22 * (1 - distance / 115)})`;
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();
    }
  }
}

export default function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const shell = canvas?.parentElement;
    if (!canvas || !ctx || !shell) return;
    const motion = window.matchMedia(desktopEffectsQuery);
    const points: Point[] = [];
    let width = 0, height = 0, frame = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    const render = () => drawNetwork(ctx, points, width, height, pointer);
    const tick = () => {
      for (const point of points) {
        point.x = (point.x + point.vx + width) % width;
        point.y = (point.y + point.vy + height) % height;
      }
      render();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      render();
      if (visible && motion.matches && !document.hidden && width > 0 && height > 0) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      points.splice(0, points.length);
      const count = Math.min(65, Math.floor(width / 16));
      for (let i = 0; i < count; i++) {
        points.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.38, vy: (Math.random() - 0.5) * 0.38 });
      }
      sync();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const track = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const clear = () => { pointer = null; };
    resize.observe(canvas);
    view.observe(canvas);
    shell.addEventListener("pointermove", track);
    shell.addEventListener("pointerleave", clear);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      shell.removeEventListener("pointermove", track);
      shell.removeEventListener("pointerleave", clear);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />;
}
