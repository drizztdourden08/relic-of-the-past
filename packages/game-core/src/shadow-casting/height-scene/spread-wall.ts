/* @layer bridge-wasm @kind logic */
import { isRubble } from './is-rubble';
import { RUBBLE, WALL_INK, WALL_INK_PX } from './height-scene.constants';
import type { CliffFaces, WallInk } from './height-scene.type';

const spreadWall = ({ levels, lows, highs }: Omit<CliffFaces, 'pixels'>, { width, entries, isGround, cliffs }: WallInk): void => {
  const ways = [1, -1, width, -width];
  const isInk = (at: number): boolean => WALL_INK.has(entries[at] ?? 0) || isRubble(entries, width, at);
  const isRim = (at: number): boolean => Number.isFinite(levels[at] ?? NaN) && isInk(at) && isGround[at] !== 1;
  const take = (from: number): number[] => {
    const rim = ways.map((way) => from + way).filter(isRim);
    for (const at of rim) {
      levels[at] = NaN;
      lows[at] = lows[from] ?? 0;
      highs[at] = highs[from] ?? 0;
      cliffs.push(at);
    }
    return rim;
  };
  let edge: readonly number[] = cliffs.filter((at) => WALL_INK.has(entries[at] ?? 0) || RUBBLE.ink.has(entries[at] ?? 0));
  for (let round = 0; round < WALL_INK_PX && edge.length > 0; round += 1) edge = edge.flatMap(take);
};

export { spreadWall };
