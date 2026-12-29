/* @layer shared-asset-extraction @kind logic */
import type { GlyphMap } from '../../glyph-map';
import { kLanguages } from '../language-data';
import { TEXT_COMMAND } from './encodable-templates.constants';
import { randomizerTemplateTexts } from './randomizer-template-texts';

const encodableTemplates = (templates: readonly string[], code: string, glyphs: GlyphMap = {}): string[] => {
  const known = new Set([...(kLanguages[code]?.alphabet ?? []), ...Object.keys(glyphs)]);
  const encodes = (line: string): boolean => [...line.replace(TEXT_COMMAND, '')].every((char) => known.has(char));
  return randomizerTemplateTexts('en').map((english, position) => {
    const line = templates[position];
    return line !== undefined && encodes(line) ? line : english;
  });
};

export { encodableTemplates };
