"use client";

import { useEffect, useRef } from "react";

/*
 * The hero piece: a cloud of particles that reshapes itself between a globe,
 * a code symbol and initials, turns in 3D and moves out of the cursor's way.
 */

type Point = [number, number, number]; // x, y, z in -1..1

const COUNT = 1400;
const HOLD = 4.5; // seconds on each shape

function globe(): Point[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / COUNT;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(a) * r * 0.82, y * 0.82, Math.sin(a) * r * 0.82];
  });
}

/** Points filling the letters of a word, read back from an off-screen canvas. */
function word(text: string): Point[] {
  const size = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 130px system-ui, sans-serif";
  ctx.fillText(text, size / 2, size / 2, size - 8);
  const data = ctx.getImageData(0, 0, size, size).data;
  const inside: [number, number][] = [];
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      if (data[(y * size + x) * 4 + 3] > 128) inside.push([(x / size) * 2 - 1, (y / size) * 2 - 1]);
    }
  }
  // A large prime stride spreads the particles evenly over the letters.
  return Array.from({ length: COUNT }, (_, i) => {
    const [x, y] = inside[(i * 7919) % inside.length];
    return [x, y, ((i % 7) - 3) * 0.02];
  });
}

export default function ParticleSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Reduced motion: a still, finished globe.
    const moving = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const shapes = [globe(), word("</>"), word("MA")];
    // Particles start scattered and fly into the first shape.
    const now3d = shapes[0].map((): Point => [Math.random() * 3 - 1.5, Math.random() * 3 - 1.5, Math.random() * 2 - 1]);
    const pointer = { x: -9999, y: -9999 };
    let time = 0;
    let last = performance.now();
    let frame = 0;
    let visible = true;
    let width = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      canvas.width = canvas.height = width * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      if (!visible) return;
      if (moving) time += dt;

      const styles = getComputedStyle(canvas);
      const accent = styles.getPropertyValue("--accent");
      const ink = styles.getPropertyValue("--ink");
      const target = shapes[Math.floor(time / HOLD) % shapes.length];
      const isGlobe = target === shapes[0];
      const turn = isGlobe ? time * 0.45 : Math.sin(time * 0.8) * 0.35;
      const cos = Math.cos(turn);
      const sin = Math.sin(turn);
      // A still picture shows the finished shape at once.
      const ease = moving ? 1 - Math.exp(-dt * 3.2) : 1;

      ctx.clearRect(0, 0, width, width);
      for (let i = 0; i < COUNT; i++) {
        const p = now3d[i];
        for (let k = 0; k < 3; k++) p[k] += (target[i][k] - p[k]) * ease;

        const x = p[0] * cos + p[2] * sin;
        const z = p[2] * cos - p[0] * sin;
        const depth = 1 / (1 - z * 0.28);
        let sx = width / 2 + x * width * 0.44 * depth;
        let sy = width / 2 + p[1] * width * 0.44 * depth;

        const dx = sx - pointer.x;
        const dy = sy - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 70 && distance > 0) {
          const push = ((70 - distance) / distance) * 0.6;
          sx += dx * push;
          sy += dy * push;
        }

        ctx.globalAlpha = 0.3 + 0.7 * Math.max(0, Math.min(1, (z + 1) / 2 + 0.2));
        ctx.fillStyle = i % 4 === 0 ? ink : accent;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 * depth, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const sized = new ResizeObserver(resize);
    sized.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="aspect-square w-full"
      role="img"
      aria-label="Particles forming a globe, a code symbol and the initials MA"
    />
  );
}
