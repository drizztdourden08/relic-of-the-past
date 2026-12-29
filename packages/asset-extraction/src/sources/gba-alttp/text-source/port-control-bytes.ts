/* @layer shared-asset-extraction @kind logic */
import type { PortTextEncoding } from './port-text-encoding.type';
import {
  COLOR_COMMAND, PORT_COLORS, TEXT_CONTROL_CODE_OFFSET, TEXT_CONTROL_PAGE_OFFSET, TEXT_CONTROL_PARAM_OFFSET,
  TEXT_GLYPH_PAGE, UNUSED_COMMAND_PREFIX, US_TEXT_CONFIG,
} from './text-source.constants';
import { textConfig } from './text-config';

const glyphBytes = (code: number, encoding: PortTextEncoding): number[] => {
  const glyph = encoding.glyphs.get(textConfig(US_TEXT_CONFIG).alphabet[code] ?? '');
  return glyph === undefined ? [] : [glyph];
};

const portControlBytes = (sequence: Buffer, encoding: PortTextEncoding): number[] => {
  const us = textConfig(US_TEXT_CONFIG);
  const code = sequence[TEXT_CONTROL_CODE_OFFSET];
  if (code === undefined) return [];
  if (sequence[TEXT_CONTROL_PAGE_OFFSET] === TEXT_GLYPH_PAGE) return glyphBytes(code, encoding);
  const slot = code - us.commandStart;
  const name = us.commandNames[slot];
  if (name === undefined || name.startsWith(UNUSED_COMMAND_PREFIX)) return [];
  if (us.commandLengths[slot] === 1) return encoding.command(name, null);
  const param = sequence[TEXT_CONTROL_PARAM_OFFSET];
  if (param === undefined) return [];
  return encoding.command(name, name === COLOR_COMMAND ? PORT_COLORS.get(param) ?? param : param);
};

export { portControlBytes };
