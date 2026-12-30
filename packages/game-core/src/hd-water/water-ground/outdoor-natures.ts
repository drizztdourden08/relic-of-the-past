/* @layer bridge-wasm @kind logic */
import { OUTDOOR_FALLS, TILE_COUNT, TILE_NATURE } from './water-ground.constants';

const outdoorNatures = (): Uint8Array => {
  const out = new Uint8Array(TILE_COUNT).fill(TILE_NATURE.wet);
  for (const tile of OUTDOOR_FALLS) out[tile] = TILE_NATURE.fall;
  return out;
};

export { outdoorNatures };
