/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { TileIndex } from './object-finding.type';
import { tileKey } from './tile-key';

const tileIndex = ({ hashes }: AreaPixels): TileIndex => {
  const byHash = new Map<number, number[]>();
  for (const [cell, hash] of hashes.entries()) {
    const places = byHash.get(hash);
    if (places) places.push(cell);
    else byHash.set(hash, [cell]);
  }
  return new Map([...byHash].map(([hash, places]) => [tileKey(hash), places]));
};

export { tileIndex };
