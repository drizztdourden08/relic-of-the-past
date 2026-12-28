/* @layer shared-game @kind logic */
import { PORT_EXTRA_FIRST_TILE } from '@rotp/asset-extraction';
import { ART_FIRST_INDEX, ART_GLYPHS } from './menu-art.constants';

const artTileOf = (glyph: string): number | null => {
  const at = ART_GLYPHS.indexOf(glyph);
  return at < 0 ? null : PORT_EXTRA_FIRST_TILE + ART_FIRST_INDEX + at;
};

export { artTileOf };
