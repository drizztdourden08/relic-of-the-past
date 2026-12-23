/* @layer renderer-hud @kind logic */
import type { PauseGlyph } from '../PauseText.type';
import { glyphOf } from './glyph-of';

const glyphsOfWord = (word: string): PauseGlyph[] | null => {
  const glyphs = [...word].map(glyphOf);
  return glyphs.every((glyph): glyph is PauseGlyph => glyph !== null) ? glyphs : null;
};

export { glyphsOfWord };
