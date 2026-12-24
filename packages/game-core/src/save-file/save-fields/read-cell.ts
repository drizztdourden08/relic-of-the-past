/* @layer bridge-wasm @kind logic */
import { BYTE_BITS, WORD_WIDTH } from './save-fields.constants';
import { fieldWidth } from './field-width';
import type { SaveField } from './save-field.type';

const readCell = (block: Uint8Array, field: SaveField): number => {
  const low = block[field.offset] ?? 0;
  return fieldWidth(field) === WORD_WIDTH ? low | ((block[field.offset + 1] ?? 0) << BYTE_BITS) : low;
};

export { readCell };
