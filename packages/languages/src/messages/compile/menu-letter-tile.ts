/* @layer shared-game @kind logic */
import type { GrammarRules } from '../names/grammar/grammar.type';
import { HYPHEN_TILE, LETTER_FIRST_TILE } from '../pack-set/names-from-screens.constants';
import { artTileOf } from './menu-art';
import { DRAWN_LETTERS, FIRST_LETTER, MOVED_LETTERS } from './menu-letter-tile.constants';

const cartridgeTile = (glyph: string): number =>
  (glyph === '-' ? HYPHEN_TILE : LETTER_FIRST_TILE + (glyph.charCodeAt(0) - FIRST_LETTER));

const menuLetterTile = (glyph: string, language: GrammarRules['language']): number => {
  const drawn = DRAWN_LETTERS[language]?.includes(glyph) === true ? artTileOf(glyph) : null;
  return drawn ?? MOVED_LETTERS[language]?.[glyph] ?? cartridgeTile(glyph);
};

export { menuLetterTile };
