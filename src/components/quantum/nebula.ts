// Pixel nebula used by the "quantum" art direction.
// Palette sampled from the Starknet L1 visuals: violet haze -> rose/orange -> cream core.
// Everything is deterministic for a given seed, so a project always gets the same nebula.

type RGB = [number, number, number];

const STOPS: Array<[number, RGB]> = [
  [0, [11, 11, 14]],
  [50, [36, 26, 56]],
  [90, [70, 40, 120]],
  [125, [115, 55, 140]],
  [155, [175, 75, 125]],
  [180, [220, 100, 95]],
  [200, [240, 140, 80]],
  [222, [250, 200, 130]],
  [240, [250, 240, 215]],
  [255, [255, 255, 255]],
];

const LUT: RGB[] = Array.from({ length: 256 }, (_, v) => {
  for (let k = 0; k < STOPS.length - 1; k += 1) {
    const [a, ca] = STOPS[k];
    const [b, cb] = STOPS[k + 1];
    if (v >= a && v <= b) {
      const t = (v - a) / (b - a);
      return ca.map((c, i) => Math.round(c + (cb[i] - c) * t)) as RGB;
    }
  }
  return STOPS[STOPS.length - 1][1];
});

export function nebulaColor(value: number): string {
  const [r, g, b] = LUT[Math.max(0, Math.min(255, Math.floor(value)))];
  return `rgb(${r},${g},${b})`;
}

export function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  return (h >>> 0) % 100000;
}

function valueNoise(rand: () => number, cw: number, ch: number) {
  const grid = Array.from({ length: ch + 1 }, () =>
    Array.from({ length: cw + 1 }, () => rand())
  );
  const smooth = (t: number) => t * t * (3 - 2 * t);
  return (u: number, v: number) => {
    const x = u * cw;
    const y = v * ch;
    const x0 = Math.min(cw - 1, Math.floor(x));
    const y0 = Math.min(ch - 1, Math.floor(y));
    const fx = smooth(x - x0);
    const fy = smooth(y - y0);
    const top = grid[y0][x0] + (grid[y0][x0 + 1] - grid[y0][x0]) * fx;
    const bottom = grid[y0 + 1][x0] + (grid[y0 + 1][x0 + 1] - grid[y0 + 1][x0]) * fx;
    return top + (bottom - top) * fy;
  };
}

function fractalNoise(rand: () => number, aspect: number) {
  const octaves = ([[5, 0.5], [12, 0.45], [30, 0.35], [70, 0.5]] as const).map(
    ([cells, weight]) =>
      [valueNoise(rand, cells, Math.max(2, Math.round(cells / aspect))), weight] as const
  );
  return (u: number, v: number) => {
    let acc = 0.5;
    octaves.forEach(([noise, weight]) => {
      acc = acc * (1 - weight) + noise(u, v) * weight;
    });
    return Math.max(0, Math.min(1, (acc - 0.5) * 3.2 + 0.5));
  };
}

/** Glow intensity (0-232) per cell, radiating from the top-right corner. */
export function glowField(gw: number, gh: number, seed: number, reach = 0.52): Float32Array {
  const rand = seededRandom(seed);
  const texture = fractalNoise(rand, gw / gh);
  const field = new Float32Array(gw * gh);
  const radius = gw * reach;
  const cx = gw * 1.02;
  const cy = radius * 0.25;
  for (let y = 0; y < gh; y += 1) {
    for (let x = 0; x < gw; x += 1) {
      const dx = (x - cx) / radius;
      const dy = (y - cy) / (radius * 0.75);
      const radial = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy)) ** 2.1;
      const tex = 0.55 + 0.45 * texture(x / gw, y / gh);
      field[y * gw + x] = Math.min(232, Math.max(0, radial * tex * 255 + (rand() - 0.5) * 28));
    }
  }
  return field;
}
