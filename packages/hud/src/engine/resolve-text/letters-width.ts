/* @layer shared-hud @kind logic */
import { columnsForSpriteChar } from './columns-for-sprite-char';
import { gameAdvance } from './game-advance';
import { hasSpriteLetters } from './has-sprite-letters';
import { GAME_FONT_DESIGN_SIZE, SPRITE_GLYPH_SIZE, WEB_WORD_GAP, WORD_RUNS } from './resolve-text.constants';

const runWidth = (run: string): number => {
  if (!hasSpriteLetters(run)) return (gameAdvance(run) * SPRITE_GLYPH_SIZE) / GAME_FONT_DESIGN_SIZE + WEB_WORD_GAP;
  return [...run].reduce((total, char) => total + columnsForSpriteChar(char), 0) * SPRITE_GLYPH_SIZE;
};

const lettersWidth = (text: string): number =>
  text.toUpperCase().split(WORD_RUNS).reduce((total, run) => total + (run ? runWidth(run) : 0), 0);

export { lettersWidth };
