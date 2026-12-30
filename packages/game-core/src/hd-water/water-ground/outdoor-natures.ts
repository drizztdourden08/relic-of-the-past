/* @layer bridge-wasm @kind logic */
import { OUTDOOR_DRY, OUTDOOR_FALLS, TILE_COUNT, TILE_NATURE } from './water-ground.constants';

const outdoorNatures = (): Uint8Array => {
  const out = new Uint8Array(TILE_COUNT).fill(TILE_NATURE.wet);
  for (const tile of OUTDOOR_FALLS) out[tile] = TILE_NATURE.fall;
  for (const tile of OUTDOOR_DRY) out[tile] = TILE_NATURE.dry;
  return out;
};

export { outdoorNatures };
