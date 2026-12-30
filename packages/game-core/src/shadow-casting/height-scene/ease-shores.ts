/* @layer bridge-wasm @kind logic */
import { isWaterAttribute } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import type { LevelCell } from './height-scene.type';

const easeShores = ({ cols, attributes }: AreaPixels, tiles: readonly LevelCell[]): LevelCell[] => {
  const waterAt = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && isWaterAttribute(attributes[cell] ?? 0) ? tile : null;
  };
  return tiles.map((tile, cell) => {
    if (typeof tile !== 'number' || isWaterAttribute(attributes[cell] ?? 0)) return tile;
    const isShore = [cell - 1, cell + 1, cell - cols, cell + cols].some((next) => {
      const water = waterAt(next);
      return water !== null && water < tile;
    });
    return isShore ? 'eased' : tile;
  });
};

export { easeShores };
