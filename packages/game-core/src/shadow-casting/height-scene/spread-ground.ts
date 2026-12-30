/* @layer bridge-wasm @kind logic */
import { THICK_GROUND } from './height-scene.constants';

const spreadGround = (levels: Float32Array, width: number, cliffs: readonly number[], isGround: (at: number) => boolean): void => {
  const ways = [1, -1, width, -width], around = [...ways, width + 1, width - 1, 1 - width, -width - 1];
  const isThick = (at: number): boolean => isGround(at) && around.filter((way) => isGround(at + way)).length >= THICK_GROUND;
  const levelBeside = (at: number): number | undefined => {
    const beside = ways.flatMap((way) => levels[at + way] ?? []).filter((level) => !Number.isNaN(level));
    return beside.find((level) => Number.isFinite(level)) ?? beside[0];
  };
  const round = (from: readonly number[], isWanted: (at: number) => boolean): number[] => {
    const found = from.flatMap((at): [number, number][] => {
      const level = Number.isNaN(levels[at] ?? 0) && isWanted(at) ? levelBeside(at) : undefined;
      return level === undefined ? [] : [[at, level]];
    });
    for (const [at, level] of found) levels[at] = level;
    return found.flatMap(([at]) => ways.map((way) => at + way));
  };
  let edge = round(cliffs, isThick);
  while (edge.length > 0) edge = round([...new Set(edge)], isThick);
  round(cliffs, isGround);
};

export { spreadGround };
