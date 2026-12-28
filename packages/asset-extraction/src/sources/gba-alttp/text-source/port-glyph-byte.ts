/* @layer shared-asset-extraction @kind logic */
import { PORT_GLYPH_SUBSTITUTES } from './text-source.constants';

const portGlyphByte = (value: number, glyphs: ReadonlyMap<string, number>): number | undefined => {
  const character = String.fromCharCode(value);
  return glyphs.get(PORT_GLYPH_SUBSTITUTES[character] ?? character);
};

export { portGlyphByte };
