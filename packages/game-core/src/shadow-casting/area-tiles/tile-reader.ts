/* @layer bridge-wasm @kind logic */
import type { AreaTiles, KnownTile } from './area-tiles.type';
import { decodeTile } from './decode-tile';
import { tileHash } from './tile-hash';

const tileReader = ({ vram, tileBase, withoutShadows }: AreaTiles): (word: number) => KnownTile => {
  const seen = new Map<number, KnownTile>();
  return (word) => {
    const known = seen.get(word);
    if (known) return known;
    const drawn = decodeTile(vram, tileBase, word);
    const tile = { pixels: withoutShadows ? decodeTile(withoutShadows, 0, word) : drawn, hash: tileHash(drawn) };
    seen.set(word, tile);
    return tile;
  };
};

export { tileReader };
