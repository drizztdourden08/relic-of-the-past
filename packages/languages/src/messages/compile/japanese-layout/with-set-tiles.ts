/* @layer shared-game @kind logic */
import {
  BLANK_TILE, BOTTOM_HALF, JA_BLANK_TILE, JA_DIGIT_TOPS, JA_DOT_TILE, PALETTE_MASK, TEXT_MAP, TEXT_PALETTE, TILE_MASK,
} from './japanese-layout.constants';
import type { SetTiles, Stripe } from './japanese-layout.type';

const ownWord = (word: number, { digits, dot }: SetTiles): number => {
  const tile = word & TILE_MASK;
  if (tile === JA_BLANK_TILE) return BLANK_TILE;
  if (tile === JA_DOT_TILE) return (dot & ~PALETTE_MASK) | TEXT_PALETTE;
  const digit = JA_DIGIT_TOPS.findIndex((top) => tile === top || tile === top + BOTTOM_HALF);
  const own = digits[digit];
  if (!own) return word;
  return ((tile === JA_DIGIT_TOPS[digit] ? own.top : own.bottom) & ~PALETTE_MASK) | TEXT_PALETTE;
};

const withSetTiles = (stripes: readonly Stripe[], tiles: SetTiles): Stripe[] => stripes.map((stripe) => (
  stripe.address < TEXT_MAP ? stripe : { ...stripe, words: stripe.words.map((word) => ownWord(word, tiles)) }
));

export { withSetTiles };
