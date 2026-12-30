/* @layer bridge-wasm @kind logic */
import { TILE_COUNT } from './water-ground.constants';
import type { WaterKinds } from './water-ground.type';

const fallTiles = ({ falls }: WaterKinds): Uint8Array => {
  const out = new Uint8Array(TILE_COUNT);
  for (const tile of falls) out[tile] = 1;
  return out;
};

export { fallTiles };
