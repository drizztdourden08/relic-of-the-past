/* @layer shared-hud @kind logic */
import { KANA_OR_KANJI } from './game-advance.constants';
import { evenAdvance } from './even-advance';
import { gameAdvance } from './game-advance';
import { lettersWidth } from './letters-width';
import { snapGameFontSize } from './snap-game-font-size';
import { FONT_ADVANCE_RATIO, GAME_FONT_DESIGN_SIZE, SPRITE_GLYPH_SIZE } from './resolve-text.constants';
import type { HudTextSpec } from '../../types/hud-text';

const plainAdvance = (text: string): number =>
  [...text].reduce((total, char) => total + (KANA_OR_KANJI.test(char) ? 1 : FONT_ADVANCE_RATIO), 0);

const drawnTextWidth = (text: string, { face, tracking = 0, even }: Pick<HudTextSpec, 'face' | 'tracking' | 'even'>): number => {
  if (face.from === 'sprite') return face.set === 'hud-digits' ? text.length * SPRITE_GLYPH_SIZE : lettersWidth(text);
  if (even) {
    const size = face.family === 'game' ? snapGameFontSize(face.size) : face.size;
    return [...text].reduce((total, letter) => total + evenAdvance(letter), 0) * size;
  }
  const spread = [...text].length * tracking;
  if (face.family !== 'game') return plainAdvance(text) * face.size + spread;
  return (gameAdvance(text) * snapGameFontSize(face.size)) / GAME_FONT_DESIGN_SIZE + spread;
};

export { drawnTextWidth };
