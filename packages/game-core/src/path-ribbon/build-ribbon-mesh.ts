/* @layer bridge-wasm @kind logic */
import { HALF_WIDTH_PX, TANGENT_REACH, WHIRL_HALF_PX } from './path-ribbon.constants';
import type { RibbonMesh, RibbonPoint, RibbonWhirl } from './path-ribbon.type';
import { smoothLine } from './smooth-line';

const WHIRL_KIND = 2;
const CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const;

const nearestOn = (line: readonly RibbonPoint[], { x, y }: RibbonPoint): { at: number; gap: number } => {
  let best = { at: 0, gap: Number.POSITIVE_INFINITY };
  line.forEach((point, at) => {
    const gap = Math.hypot(point.x - x, point.y - y);
    if (gap < best.gap) best = { at, gap };
  });
  return best;
};

const lengthsOf = (line: readonly RibbonPoint[]): number[] => {
  let sum = 0;
  return line.map((point, at) => {
    const before = line[at - 1] ?? point;
    sum += Math.hypot(point.x - before.x, point.y - before.y);
    return sum;
  });
};

const tangentAt = (line: readonly RibbonPoint[], at: number): RibbonPoint => {
  const a = line[Math.max(0, at - TANGENT_REACH)] ?? { x: 0, y: 0 };
  const b = line[Math.min(line.length - 1, at + TANGENT_REACH)] ?? a;
  const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
};

const buildRibbonMesh = (points: readonly RibbonPoint[], whirls: readonly RibbonWhirl[]): RibbonMesh => {
  const line = smoothLine(points);
  const lengths = lengthsOf(line);
  const vertices: number[] = [];
  const indices: number[] = [];
  line.forEach((point, at) => {
    const { x, y } = tangentAt(line, at);
    const along = lengths[at] ?? 0;
    for (const side of [-HALF_WIDTH_PX, HALF_WIDTH_PX]) vertices.push(point.x - y * side, point.y + x * side, along, side, -y, -x, along);
    if (at === 0) return;
    const next = at * 2;
    indices.push(next - 2, next - 1, next, next, next - 1, next + 1);
  });
  whirls.forEach((whirl, nth) => {
    const along = lengths[nearestOn(line, whirl).at] ?? 0;
    const first = line.length * 2 + nth * CORNERS.length;
    for (const [right, down] of CORNERS) {
      const [dx, dy] = [right * WHIRL_HALF_PX, down * WHIRL_HALF_PX];
      vertices.push(whirl.x + dx, whirl.y + dy, dx, dy, WHIRL_KIND, whirl.isQuiet ? 1 : 0, along);
    }
    indices.push(first, first + 1, first + 2, first + 2, first + 1, first + 3);
  });
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
    total: lengths.at(-1) ?? 0,
    along: (point) => lengths[nearestOn(line, point).at] ?? 0,
    beside: (point) => nearestOn(line, point).gap,
  };
};

export { buildRibbonMesh };
