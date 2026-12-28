/* @layer shared-asset-extraction @kind logic */
import {
  CAPTION_BIG_BASE, CAPTION_BIG_DIGITS, CAPTION_BIG_FONT, CAPTION_BIG_SPECIAL, CAPTION_BLANK,
  CAPTION_FONT_STEP, CAPTION_SMALL_BASE,
} from './ending-source.constants';

const bigTile = (tile: number): number =>
  CAPTION_BIG_SPECIAL[tile] ?? (tile >= CAPTION_BIG_DIGITS ? tile + CAPTION_FONT_STEP : tile - 1);

const captionTileToSnes = (word: number): number => {
  const font = word >> 8;
  const tile = word & 0xff;
  if (font === CAPTION_BIG_FONT) return CAPTION_BIG_BASE | bigTile(tile);
  const small = CAPTION_SMALL_BASE[font];
  return small === undefined ? CAPTION_BLANK : small | (tile + CAPTION_FONT_STEP);
};

export { captionTileToSnes };
