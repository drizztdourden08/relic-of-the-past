/* @layer bridge-wasm @kind logic */
import { neighboursOf } from './neighbours-of';

const BRIDGE_CELLS = 14;
const FAR = 0xffff;

const walk = (course: Uint16Array, from: number[], water: Uint8Array, size: number): void => {
  let front = from;
  while (front.length > 0) {
    const next = new Set<number>();
    for (const at of front) {
      for (const beside of neighboursOf(at, size)) {
        const isStraight = Math.abs(beside - at) === 1 || Math.abs(beside - at) === size;
        const way = (course[at] ?? FAR) + (isStraight ? 5 : 7);
        if (!water[beside] || way >= (course[beside] ?? FAR)) continue;
        course[beside] = way;
        next.add(beside);
      }
    }
    front = [...next];
  }
};

const gapBetween = (at: number, other: number, size: number): number =>
  Math.max(Math.abs((at % size) - (other % size)), Math.abs(Math.floor(at / size) - Math.floor(other / size)));

const nearestLanding = (body: readonly number[], reached: readonly number[], size: number): { at: number; from: number; gap: number } => {
  const best = { at: -1, from: -1, gap: BRIDGE_CELLS + 1 };
  for (const at of body) {
    for (const from of reached) {
      const gap = gapBetween(at, from, size);
      if (gap < best.gap) Object.assign(best, { at, from, gap });
    }
  }
  return best;
};

const riverCourse = (bodies: readonly (readonly number[])[], lake: readonly number[], edge: Uint8Array, water: Uint8Array, size: number): Uint16Array => {
  const course = new Uint16Array(size * size).fill(FAR);
  lake.forEach((at) => { course[at] = 0; });
  walk(course, [...lake], water, size);
  const isEdge = (at: number): boolean => edge[at] === 1;
  let waiting = bodies.filter((body) => course[body[0] ?? 0] === FAR);
  while (waiting.length > 0) {
    const reached = bodies.filter((body) => !waiting.includes(body)).flat().filter(isEdge);
    const landings = waiting.map((body) => ({ body, ...nearestLanding(body.filter(isEdge), reached, size) }));
    const next = landings.sort((a, b) => a.gap - b.gap)[0];
    if (!next) break;
    const start = next.at >= 0 ? next.at : Math.max(...next.body);
    course[start] = next.at >= 0 ? (course[next.from] ?? 0) + next.gap * 5 : 0;
    walk(course, [start], water, size);
    waiting = waiting.filter((body) => body !== next.body);
  }
  return course.map((way) => Math.round(way / 5));
};

export { riverCourse };
