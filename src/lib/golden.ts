/**
 * Golden-rectangle tiling used by the home page.
 * A rectangle with sides 1 : φ is cut into squares (Fibonacci tiling): left, top, right, bottom, …
 * For every square we also return the quarter-circle arc of the golden spiral that passes through it.
 */
export const PHI = (1 + Math.sqrt(5)) / 2;

export interface GoldenSquare {
  x: number;
  y: number;
  size: number;
  /** SVG path of the spiral arc inside this square */
  arc: string;
}

export function goldenTiling(width: number, count: number): { height: number; squares: GoldenSquare[] } {
  const height = width / PHI;
  let x = 0;
  let y = 0;
  let w = width;
  let h = height;
  const squares: GoldenSquare[] = [];
  const f = (n: number) => n.toFixed(2);

  for (let i = 0; i < count; i++) {
    const side = i % 4; // 0 = cut from left, 1 = top, 2 = right, 3 = bottom
    let s: number;
    let sq: { x: number; y: number };
    let from: [number, number];
    let to: [number, number];
    if (side === 0) {
      s = h; sq = { x, y }; from = [x, y + h]; to = [x + s, y]; x += s; w -= s;
    } else if (side === 1) {
      s = w; sq = { x, y }; from = [x, y]; to = [x + s, y + s]; y += s; h -= s;
    } else if (side === 2) {
      s = h; sq = { x: x + w - s, y }; from = [x + w, y]; to = [x + w - s, y + s]; w -= s;
    } else {
      s = w; sq = { x, y: y + h - s }; from = [x + w, y + h]; to = [x, y + h - s]; h -= s;
    }
    squares.push({
      x: sq.x,
      y: sq.y,
      size: s,
      arc: `M ${f(from[0])} ${f(from[1])} A ${f(s)} ${f(s)} 0 0 1 ${f(to[0])} ${f(to[1])}`,
    });
  }
  return { height, squares };
}

/** Small deterministic random generator, so decorative layouts look the same on every visit. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
