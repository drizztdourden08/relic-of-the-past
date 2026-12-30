/* @layer bridge-wasm @kind logic */
import { TILE_WAYS, WIDEST_FACE } from './height-scene.constants';
import type { CliffFaces, Nearest } from './height-scene.type';

const nearestLevel = ({ levels, pixels }: CliffFaces, wanted: Float32Array, { width, sideways }: { width: number; sideways: number }): Nearest => {
  const across = new Int16Array(levels.length), down = new Int16Array(levels.length), far = new Float32Array(levels.length).fill(Infinity);
  let edge: number[] = [];
  const offer = (at: number, x: number, y: number, into: number[]): void => {
    const wide = x * sideways, tall = y > 0 ? y : y * sideways, cost = Math.sqrt(wide * wide + tall * tall);
    if (cost > WIDEST_FACE || cost >= (far[at] ?? 0) - 0.01) return;
    far[at] = cost;
    across[at] = x;
    down[at] = y;
    into.push(at);
  };
  for (const at of pixels) for (const [x, y] of TILE_WAYS) if (levels[at + y * width + x] === wanted[at]) offer(at, x, y, edge);
  while (edge.length > 0) {
    const next: number[] = [];
    for (const from of edge) {
      const x = across[from] ?? 0, y = down[from] ?? 0, want = wanted[from];
      for (const [stepX, stepY] of TILE_WAYS) {
        const at = from - stepY * width - stepX;
        if (Number.isNaN(levels[at] ?? 0) && wanted[at] === want) offer(at, x + stepX, y + stepY, next);
      }
    }
    edge = next;
  }
  for (const at of pixels) if (far[at] !== Infinity) far[at] = Math.hypot(across[at] ?? 0, down[at] ?? 0);
  return { across, down, far };
};

export { nearestLevel };
