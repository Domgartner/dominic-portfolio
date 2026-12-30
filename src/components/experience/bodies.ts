import { noise } from "@/lib/noise";

/*
 * The shapes of the four planets, as plain numbers. This runs in a worker, away from the page,
 * so that working them out never makes the page stutter.
 */

type Rgb = [number, number, number];
type Point = [number, number, number];
type Height = (x: number, y: number, z: number) => number;

export type Ground = {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  index: Uint32Array;
};
export type CutSide = {
  positions: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  index: Uint32Array;
  pixels: Uint8Array;
};
export type Bodies = {
  lockheed: Ground;
  uav: Ground;
  seequent: Ground;
  dealfinder: Ground;
  cut: CutSide[];
};

const AROUND = 288;
const DOWN = 180;

const unit = ([x, y, z]: Point): Point => {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
};
const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const far = (a: Point, x: number, y: number, z: number) =>
  Math.hypot(a[0] - x, a[1] - y, a[2] - z);

/** Ball whose surface sits at `height` in every direction, coloured by a soft mix of two colours. */
function makeGround(
  height: Height,
  low: Rgb,
  high: Rgb,
  { grain = 3.7, cutOpen = false } = {},
): Ground {
  const count = (AROUND + 1) * (DOWN + 1);
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const step = 0.016;
  const at = (x: number, y: number, z: number): Point => {
    const n = unit([x, y, z]);
    const h = height(...n);
    return [n[0] * h, n[1] * h, n[2] * h];
  };
  for (let row = 0, i = 0; row <= DOWN; row++) {
    const theta = (row / DOWN) * Math.PI;
    for (let column = 0; column <= AROUND; column++, i += 3) {
      const phi = ((column % AROUND) / AROUND) * Math.PI * 2;
      const n: Point = [
        -Math.cos(phi) * Math.sin(theta),
        Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
      ];
      positions.set(at(...n), i);
      // The slope comes from the shape itself, so craters stay crisp on a light mesh.
      const u = unit(cross(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n));
      const v = cross(n, u);
      const slope = (d: Point) => {
        const a = at(
          n[0] + d[0] * step,
          n[1] + d[1] * step,
          n[2] + d[2] * step,
        );
        const b = at(
          n[0] - d[0] * step,
          n[1] - d[1] * step,
          n[2] - d[2] * step,
        );
        return [a[0] - b[0], a[1] - b[1], a[2] - b[2]] as Point;
      };
      normals.set(unit(cross(slope(u), slope(v))), i);
      const t = noise(n[0] * grain, n[1] * grain, n[2] * grain);
      for (let k = 0; k < 3; k++)
        colors[i + k] = low[k] + (high[k] - low[k]) * t;
    }
  }
  const index: number[] = [];
  const add = (...corners: number[]) => {
    // The cut takes away the eighth where x, y and z are all positive.
    const inCut = [0, 1, 2].every(
      (k) =>
        corners.reduce((sum, corner) => sum + positions[corner * 3 + k], 0) >
        1e-6,
    );
    if (!cutOpen || !inCut) index.push(...corners);
  };
  for (let row = 0; row < DOWN; row++)
    for (let column = 0; column < AROUND; column++) {
      const a = row * (AROUND + 1) + column + 1;
      const b = a - 1;
      const c = b + AROUND + 1;
      const d = c + 1;
      if (row > 0) add(a, b, d);
      if (row < DOWN - 1) add(b, c, d);
    }
  return { positions, normals, colors, index: new Uint32Array(index) };
}

/** Middle and size of every crater. The first nine face the visitor at the start. */
const CRATERS = Array.from({ length: 9 }, (_, i) => ({
  middle: unit([
    Math.sin(i * 2.4) * 0.9,
    Math.cos(i * 1.7 + 0.6) * 0.8 - 0.1,
    Math.cos(i * 2.4) * 0.6 + 0.45,
  ]),
  size: 0.13 + 0.11 * ((i * 0.618) % 1),
}));
// The rest fill the other side, wherever they do not run into another one.
for (let i = 0; i < 40 && CRATERS.length < 17; i++) {
  const y = 0.85 - (i / 39) * 1.7;
  const flat = Math.sqrt(1 - y * y);
  const middle: Point = [Math.cos(i * 2.4) * flat, y, Math.sin(i * 2.4) * flat];
  const size = 0.12 + 0.11 * ((i * 0.618) % 1);
  if (CRATERS.every((c) => far(c.middle, ...middle) > c.size + size + 0.12))
    CRATERS.push({ middle, size });
}

/** How far craters push the ground in, or raise it at their rims. */
function craters(x: number, y: number, z: number) {
  let height = 0;
  for (const { middle, size } of CRATERS) {
    const d = far(middle, x, y, z) / size;
    if (d > 1.7) continue;
    // A flat floor, a sloping wall and a soft rim.
    const wall = Math.min(1, Math.max(0, (d - 0.55) / 0.5));
    height -= 0.03 * (1 - wall * wall * (3 - 2 * wall));
    height += 0.007 * Math.exp(-(((d - 1.12) * 5) ** 2));
  }
  return height;
}

/** Middles of the targets. The ground is smooth around them. */
export const TARGETS: Point[] = [
  unit([-0.05, 0.12, 1]),
  unit([0.12, -0.05, -1]),
];
const lockheed: Height = (x, y, z) => {
  const off = Math.min(...TARGETS.map((middle) => far(middle, x, y, z)));
  const t = Math.min(1, Math.max(0, (off - 0.5) / 0.2));
  return 0.6 + (t && craters(y, -z, x) * 0.7 * t * t * (3 - 2 * t));
};

/** Ground of the planet that is cut open. */
const rock: Height = (x, y, z) =>
  0.62 + (noise(x * 4 + 5, y * 4 + 5, z * 4 + 5) - 0.5) * 0.06;

/** Rock layers from the outside in: each goes down to `above`. Colours are sRGB, out of 255. */
const LAYERS: { above: number; color: Rgb }[] = [
  { above: 0.595, color: [149, 200, 127] },
  { above: 0.54, color: [188, 144, 108] },
  { above: 0.45, color: [249, 206, 124] },
  { above: 0.36, color: [237, 144, 104] },
  { above: 0.25, color: [246, 231, 203] },
  { above: 0.14, color: [149, 124, 188] },
  { above: -1, color: [255, 188, 97] },
];
export const LAYER_PICTURE = 384;
const REACH = 0.68;
const SLICES = 56;

/** One flat side of the cut, between the axes `a` and `b`, with its picture of the layers. */
function cutSide(a: number, b: number): CutSide {
  const point = (u: number, v: number) => {
    const p: Point = [0, 0, 0];
    p[a] = u;
    p[b] = v;
    return p;
  };
  const positions = [0, 0, 0];
  const uvs = [0, 0];
  const index: number[] = [];
  for (let i = 0; i <= SLICES; i++) {
    const angle = ((i / SLICES) * Math.PI) / 2;
    const [u, v] = [Math.cos(angle), Math.sin(angle)];
    const r = rock(...point(u, v));
    positions.push(...point(u * r, v * r));
    uvs.push((u * r) / REACH, (v * r) / REACH);
    if (i) index.push(0, i, i + 1);
  }
  const normals = new Float32Array(positions.length);
  for (let i = 3 - a - b; i < normals.length; i += 3) normals[i] = 1;

  const pixels = new Uint8Array(LAYER_PICTURE * LAYER_PICTURE * 4);
  for (let y = 0; y < LAYER_PICTURE; y++)
    for (let x = 0; x < LAYER_PICTURE; x++) {
      const u = ((x + 0.5) / LAYER_PICTURE) * REACH;
      const v = ((y + 0.5) / LAYER_PICTURE) * REACH;
      const p = point(u * 7 + 3, v * 7 + 3);
      const r = Math.hypot(u, v);
      const wavy = r + (noise(...p) - 0.5) * 0.035;
      const layer =
        r > LAYERS[0].above
          ? 0
          : LAYERS.findIndex(({ above }, i) => i > 0 && wavy > above);
      pixels.set([...LAYERS[layer].color, 255], (y * LAYER_PICTURE + x) * 4);
    }
  return {
    positions: new Float32Array(positions),
    normals,
    uvs: new Float32Array(uvs),
    index: new Uint32Array(index),
    pixels,
  };
}

export const makeBodies = (): Bodies => ({
  lockheed: makeGround(lockheed, [0.95, 0.58, 0.08], [1, 0.76, 0.2]),
  uav: makeGround(
    (x, y, z) => 0.62 + craters(x, y, z),
    [0.38, 0.2, 0.72],
    [0.55, 0.36, 0.9],
  ),
  seequent: makeGround(rock, [0.2, 0.5, 0.2], [0.4, 0.65, 0.22], {
    grain: 5,
    cutOpen: true,
  }),
  dealfinder: makeGround(
    (x, y, z) => 0.55 + craters(z, y, x) * 0.8,
    [0.05, 0.42, 0.42],
    [0.12, 0.6, 0.5],
  ),
  cut: [cutSide(0, 1), cutSide(1, 2), cutSide(2, 0)],
});
