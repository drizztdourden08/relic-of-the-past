/* @layer bridge-wasm @kind logic */
import { WALL_INK, WALL_INK_PX } from './height-scene.constants';
import type { CliffFaces } from './height-scene.type';

const spreadWall = ({ levels, lows, highs }: Omit<CliffFaces, 'pixels'>, { width, entries, isGround, cliffs }: { width: number; entries: Uint8Array; isGround: ArrayLike<number>; cliffs: number[] }): void => {
  const ways = [1, -1, width, -width];
  const isInk = (at: number): boolean => Number.isFinite(levels[at] ?? NaN) && WALL_INK.has(entries[at] ?? 0) && isGround[at] !== 1;
  let edge: readonly number[] = cliffs.filter((at) => WALL_INK.has(entries[at] ?? 0));
  for (let round = 0; round < WALL_INK_PX && edge.length > 0; round += 1) {
    const next: number[] = [];
    for (const from of edge) {
      for (const way of ways) {
        const at = from + way;
        if (!isInk(at)) continue;
        levels[at] = NaN;
        lows[at] = lows[from] ?? 0;
        highs[at] = highs[from] ?? 0;
        cliffs.push(at);
        next.push(at);
      }
    }
    edge = next;
  }
};

export { spreadWall };
