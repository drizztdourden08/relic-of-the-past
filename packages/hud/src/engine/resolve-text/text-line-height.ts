/* @layer shared-hud @kind logic */
import { snapGameFontSize } from './snap-game-font-size';
import { FONT_LINE_HEIGHT_RATIO, SPRITE_GLYPH_SIZE, SPRITE_LINE_GAP } from './resolve-text.constants';
import type { HudTextFace } from '../../types/hud-text';

const textLineHeight = (face: HudTextFace): number => {
  if (face.from === 'sprite') return SPRITE_GLYPH_SIZE + SPRITE_LINE_GAP;
  return (face.family === 'game' ? snapGameFontSize(face.size) : face.size) * FONT_LINE_HEIGHT_RATIO;
};

export { textLineHeight };
