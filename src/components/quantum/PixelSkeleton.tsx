import { Box } from "@chakra-ui/layout";
import type { BoxProps } from "@chakra-ui/layout";
import { useEffect, useRef } from "react";

type PixelSkeletonProps = BoxProps & {
  cell?: number;
};

const COLORS = ["rgba(255,255,255,0.05)", "rgba(255,255,255,0.09)", "rgba(140,82,224,0.22)", "rgba(140,82,224,0.38)"];

function pickColor() {
  const r = Math.random();
  if (r < 0.55) return COLORS[0];
  if (r < 0.85) return COLORS[1];
  if (r < 0.96) return COLORS[2];
  return COLORS[3];
}

// Loading placeholder made of flickering pixels, in the quantum art direction.
function PixelSkeleton({ cell = 6, ...boxProps }: PixelSkeletonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = Math.ceil(width / cell);
    const rows = Math.ceil(height / cell);
    const paint = (x: number, y: number) => {
      ctx.clearRect(x * cell, y * cell, cell, cell);
      ctx.fillStyle = pickColor();
      ctx.fillRect(x * cell, y * cell, cell - 1, cell - 1);
    };
    for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) paint(x, y);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const flicker = setInterval(() => {
      const count = Math.ceil(cols * rows * 0.15);
      for (let n = 0; n < count; n += 1) {
        paint(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows));
      }
    }, 120);
    return () => clearInterval(flicker);
  }, [cell]);

  return (
    <Box {...boxProps}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
    </Box>
  );
}

export default PixelSkeleton;
