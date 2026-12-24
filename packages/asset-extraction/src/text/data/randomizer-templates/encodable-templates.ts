/* @layer shared-asset-extraction @kind logic */
import type { GlyphMap } from '../../glyph-map';
import { kLanguages } from '../language-data';
import { RANDOMIZER_DIALOGUE_TEMPLATES } from './randomizer-templates.constants';

const ROW_COMMAND = /\[\d\]/g;

const encodableTemplates = (templates: readonly string[], code: string, glyphs: GlyphMap = {}): string[] => {
  const known = new Set([...(kLanguages[code]?.alphabet ?? []), ...Object.keys(glyphs)]);
  const encodes = (line: string): boolean => [...line.replace(ROW_COMMAND, '')].every((char) => known.has(char));
  return RANDOMIZER_DIALOGUE_TEMPLATES.map((english, position) => {
    const line = templates[position];
    return line !== undefined && encodes(line) ? line : english;
  });
};

export { encodableTemplates };
