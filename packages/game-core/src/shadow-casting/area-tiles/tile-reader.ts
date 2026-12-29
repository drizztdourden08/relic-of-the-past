/* @layer bridge-wasm @kind logic */
import type { AreaTiles, KnownTile } from './area-tiles.type';
import { decodeTile } from './decode-tile';
import { tileHash } from './tile-hash';

const tileReader = ({ vram, tileBase }: AreaTiles): (word: number) => KnownTile => {
  const seen = new Map<number, KnownTile>();
  return (word) => {
    const known = seen.get(word);
    if (known) return known;
    const pixels = decodeTile(vram, tileBase, word);
    const tile = { pixels, hash: tileHash(pixels) };
    seen.set(word, tile);
    return tile;
  };
};

export { tileReader };
