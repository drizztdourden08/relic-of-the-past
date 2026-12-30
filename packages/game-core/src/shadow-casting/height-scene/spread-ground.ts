/* @layer bridge-wasm @kind logic */
import { THICK_GROUND, TILE_WAYS } from './height-scene.constants';

const spreadGround = (levels: Float32Array, width: number, cliffs: readonly number[], isGround: Uint8Array): void => {
  const ways = [1, -1, width, -width], around = TILE_WAYS.map(([across, down]) => down * width + across);
  const isThick = (at: number): boolean => {
    if (isGround[at] !== 1) return false;
    let count = 0;
    for (const way of around) count += isGround[at + way] ?? 0;
    return count >= THICK_GROUND;
  };
  const levelBeside = (at: number): number => {
    let slope = NaN;
    for (const way of ways) {
      const level = levels[at + way] ?? NaN;
      if (Number.isFinite(level)) return level;
      if (!Number.isNaN(level)) slope = level;
    }
    return slope;
  };
  const find = (from: readonly number[], isWanted: (at: number) => boolean): Map<number, number> => {
    const found = new Map<number, number>();
    for (const at of from) {
      if (!Number.isNaN(levels[at] ?? 0) || !isWanted(at)) continue;
      const level = levelBeside(at);
      if (!Number.isNaN(level)) found.set(at, level);
    }
    return found;
  };
  const round = (from: readonly number[], isWanted: (at: number) => boolean): number[] => {
    const next: number[] = [];
    for (const [at, level] of find(from, isWanted)) {
      levels[at] = level;
      for (const way of ways) next.push(at + way);
    }
    return next;
  };
  let edge = round(cliffs, isThick);
  while (edge.length > 0) edge = round(edge, isThick);
  round(cliffs, (at) => isGround[at] === 1);
};

export { spreadGround };
