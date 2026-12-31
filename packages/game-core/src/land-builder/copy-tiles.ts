/* @layer bridge-wasm @kind logic */
import type { AreaTiles, CorrectedTiles } from '../shadow-casting/area-tiles';

const copyCorrected = ({ places, drawn, bare }: CorrectedTiles): CorrectedTiles => ({ places: places.slice(), drawn: drawn.slice(), bare: bare.slice() });

const copyTiles = ({ cols, rows, stride, tileBase, words, vram, cgram, attributes, withoutShadows, corrected }: AreaTiles): AreaTiles => ({
  cols, rows, stride, tileBase, words: words.slice(), vram: vram.slice(), cgram: cgram.slice(), attributes: attributes.slice(), withoutShadows: withoutShadows?.slice() ?? null,
  corrected: corrected && copyCorrected(corrected),
});

export { copyTiles };
