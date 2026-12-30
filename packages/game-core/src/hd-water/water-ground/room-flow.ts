/* @layer bridge-wasm @kind logic */
import { MIRROR_X, TILE_NUMBER_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { CURRENT_SPEED, CURRENT_TILE } from './water-ground.constants';

const roomFlow = (words: Uint16Array): readonly [x: number, y: number] => {
  const current = words.find((word) => (word & TILE_NUMBER_MASK) === CURRENT_TILE);
  if (current === undefined) return [0, 0];
  return [current & MIRROR_X ? CURRENT_SPEED : -CURRENT_SPEED, 0];
};

export { roomFlow };
