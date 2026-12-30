/* @layer bridge-wasm @kind logic */
import { isWaterAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { SHORE_CELLS, SOLID_ATTRIBUTES } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const liftShores = (tiles: readonly LevelCell[], { attributes, cols }: AreaPixels): LevelCell[] => {
  const out = [...tiles];
  const besides = (cell: number): number[] => {
    const col = cell % cols;
    return [col > 0 ? cell - 1 : -1, col < cols - 1 ? cell + 1 : -1, cell - cols, cell + cols];
  };
  const isLowRim = (cell: number, level: number): boolean => {
    const own = out[cell];
    return typeof own === 'number' && own < level && SOLID_ATTRIBUTES.has(attributes[cell] ?? 0);
  };
  const lift = (cell: number): number[] => {
    const level = out[cell];
    if (typeof level !== 'number') return [];
    const rim = besides(cell).filter((near) => isLowRim(near, level));
    for (const near of rim) out[near] = level;
    return rim;
  };
  let edge = [...attributes.keys()].filter((cell) => isWaterAttribute(attributes[cell] ?? 0));
  for (let round = 0; round < SHORE_CELLS; round += 1) edge = edge.flatMap(lift);
  return out;
};

export { liftShores };
