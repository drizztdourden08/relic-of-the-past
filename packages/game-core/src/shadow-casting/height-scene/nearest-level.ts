/* @layer bridge-wasm @kind logic */
import { PIXELS_A_STEP, TILE_WAYS, WIDEST_FACE } from './height-scene.constants';
import type { CliffFaces, NearestRules, NearestSearch } from './height-scene.type';

const nearestLevel = ({ levels, pixels }: CliffFaces, wanted: Float32Array, { width, sideways, fits }: NearestRules): NearestSearch => {
  const across = new Int16Array(levels.length), down = new Int16Array(levels.length), far = new Float32Array(levels.length).fill(Infinity);
  const ways = TILE_WAYS.map(([x, y]) => ({ x, y, step: y * width + x }));
  let edge: number[] = [];
  const offer = (at: number, x: number, y: number, into: number[]): void => {
    const wide = x * sideways, tall = y > 0 ? y : y * sideways, cost = Math.sqrt(wide * wide + tall * tall);
    if (cost > WIDEST_FACE || cost >= (far[at] ?? 0) - 0.01) return;
    far[at] = cost;
    across[at] = x;
    down[at] = y;
    into.push(at);
  };
  for (const at of pixels) for (const { x, y, step } of ways) if (fits(at + step, at)) offer(at, x, y, edge);
  const widen = (): number => {
    const next: number[] = [], done = edge.length;
    for (const from of edge) {
      const farX = across[from] ?? 0, farY = down[from] ?? 0, want = wanted[from];
      for (const { x, y, step } of ways) {
        const at = from - step;
        if (Number.isNaN(levels[at] ?? 0) && wanted[at] === want) offer(at, farX + x, farY + y, next);
      }
    }
    edge = next;
    return done;
  };
  return () => {
    for (let done = 0; edge.length > 0 && done < PIXELS_A_STEP;) done += widen();
    if (edge.length > 0) return null;
    for (const at of pixels) if (far[at] !== Infinity) far[at] = Math.hypot(across[at] ?? 0, down[at] ?? 0);
    return { across, down, far };
  };
};

export { nearestLevel };
