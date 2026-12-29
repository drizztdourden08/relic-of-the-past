/* @layer shared-asset-extraction @kind logic */
import { portControlBytes } from './port-control-bytes';
import { portGlyphByte } from './port-glyph-byte';
import { portTextEncoding } from './port-text-encoding';
import type { PortTextFormat } from './port-text-encoding.type';
import {
  TEXT_CONTROL_BYTE, TEXT_CONTROL_CODE_OFFSET, TEXT_CONTROL_MIN_BYTES, TEXT_CONTROL_PAGE_OFFSET, TEXT_END_COMMAND,
  TEXT_GLYPH_PAGE, TEXT_PAD_SIGN, TEXT_SPACE, TEXT_TERMINATOR,
} from './text-source.constants';

const endsMessage = (sequence: Buffer): boolean =>
  sequence.length < TEXT_CONTROL_MIN_BYTES
  || (sequence[TEXT_CONTROL_PAGE_OFFSET] !== TEXT_GLYPH_PAGE && sequence[TEXT_CONTROL_CODE_OFFSET] === TEXT_END_COMMAND);

const padSignBytes = (bytes: Buffer, index: number): number =>
  (bytes[index + 1] === TEXT_SPACE ? 2 : 1);

const toPortDialogue = (bytes: Buffer, format: PortTextFormat): Buffer => {
  const encoding = portTextEncoding(format);
  const port: number[] = [];
  let index = 0;
  while (index < bytes.length) {
    const value = bytes[index] ?? TEXT_TERMINATOR;
    if (value === TEXT_TERMINATOR) break;
    if (value === TEXT_CONTROL_BYTE) {
      const sequence = bytes.subarray(index, index + (bytes[index + 1] ?? 0));
      if (endsMessage(sequence)) break;
      port.push(...portControlBytes(sequence, encoding));
      index += sequence.length;
    } else if (value === TEXT_PAD_SIGN) {
      index += padSignBytes(bytes, index);
    } else {
      const glyph = portGlyphByte(value, encoding.glyphs);
      if (glyph !== undefined) port.push(glyph);
      index += 1;
    }
  }
  return Buffer.from(port);
};

export { toPortDialogue };
