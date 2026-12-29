/* @layer shared-asset-extraction @kind logic */
import { newEncoder, orgEncoder } from '../../../text/dialogue-encoder';
import type { PortTextEncoding, PortTextFormat } from './port-text-encoding.type';
import { EU_TEXT_CONFIG, US_TEXT_CONFIG } from './text-source.constants';
import { textConfig } from './text-config';

const glyphCodes = (alphabet: readonly string[]): Map<string, number> =>
  new Map(alphabet.map((glyph, code) => [glyph, code]));

const euCommand = (name: string, param: number | null): number[] => {
  try {
    return newEncoder(name, param);
  } catch {
    return [];
  }
};

const portTextEncoding = (format: PortTextFormat): PortTextEncoding => {
  const us = textConfig(US_TEXT_CONFIG);
  if (format === 'us') {
    return { glyphs: glyphCodes(us.alphabet), command: (name, param) => orgEncoder(name, param, us) };
  }
  return { glyphs: glyphCodes(textConfig(EU_TEXT_CONFIG).alphabet), command: euCommand };
};

export { portTextEncoding };
