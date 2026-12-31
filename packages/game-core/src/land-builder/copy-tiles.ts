/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';

const copyTiles = ({ cols, rows, stride, tileBase, words, vram, cgram, attributes, withoutShadows }: AreaTiles): AreaTiles => ({
  cols, rows, stride, tileBase, words: words.slice(), vram: vram.slice(), cgram: cgram.slice(), attributes: attributes.slice(), withoutShadows: withoutShadows?.slice() ?? null,
});

export { copyTiles };
