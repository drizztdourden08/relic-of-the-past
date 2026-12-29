/* @layer bridge-wasm @kind logic */
import { FNV_PRIME, FNV_START } from './area-tiles.constants';

const tileHash = (pixels: Uint8Array): number => {
  let hash = FNV_START;
  for (const pixel of pixels) hash = Math.imul(hash ^ (pixel + 1), FNV_PRIME);
  return hash >>> 0;
};

export { tileHash };
