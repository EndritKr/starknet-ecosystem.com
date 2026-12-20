import { Box } from "@chakra-ui/layout";
import type { BoxProps } from "@chakra-ui/layout";
import { useEffect, useRef } from "react";

import { glowField, nebulaColor } from "./nebula";

type PixelGlowProps = BoxProps & {
  seed?: number;
  cell?: number;
  reach?: number;
  animate?: boolean;
};

const BACKGROUND = "#0B0B0E";
const THRESHOLD = 14;

// Pixel nebula glow anchored in the top-right corner of its container.
// Cells reveal in random order on mount, then a few bright cells keep "breathing".
function PixelGlow({ seed = 5, cell = 8, reach = 0.52, animate = true, ...boxProps }: PixelGlowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let twinkle: ReturnType<typeof setInterval> | undefined;

    const draw = () => {
      cancelAnimationFrame(frame);
      if (twinkle) clearInterval(twinkle);
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gw = Math.ceil(width / cell);
      const gh = Math.ceil(height / cell);
      const field = glowField(gw, gh, seed, reach);
      const cells: number[] = [];
      field.forEach((value, i) => {
        if (value > THRESHOLD) cells.push(i);
      });
      const paint = (i: number, value = field[i]) => {
        ctx.fillStyle = nebulaColor(value);
        ctx.fillRect((i % gw) * cell, Math.floor(i / gw) * cell, cell, cell);
      };

      ctx.fillStyle = BACKGROUND;
      ctx.fillRect(0, 0, width, height);
      if (!animate || reduced) {
        cells.forEach((i) => paint(i));
        return;
      }

      const order = [...cells].sort(() => Math.random() - 0.5);
      const perFrame = Math.ceil(order.length / 50);
      let k = 0;
      const step = () => {
        for (let n = 0; n < perFrame && k < order.length; n += 1, k += 1) paint(order[k]);
        if (k < order.length) {
          frame = requestAnimationFrame(step);
          return;
        }
        const bright = cells.filter((i) => field[i] > 150);
        if (!bright.length) return;
        twinkle = setInterval(() => {
          for (let n = 0; n < 6; n += 1) {
            const i = bright[Math.floor(Math.random() * bright.length)];
            paint(i, field[i] * (0.75 + Math.random() * 0.4));
          }
        }, 140);
      };
      step();
    };

    draw();
    const observer = new ResizeObserver(() => draw());
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (twinkle) clearInterval(twinkle);
    };
  }, [seed, cell, reach, animate]);

  return (
    <Box position="absolute" pointerEvents="none" {...boxProps}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
    </Box>
  );
}

export default PixelGlow;
