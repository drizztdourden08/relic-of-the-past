/* @layer bridge-wasm @kind logic */
import { fieldWidth } from './field-width';
import { readCell } from './read-cell';
import { BYTE_BITS, BYTE_MASK, WORD_MASK, WORD_WIDTH } from './save-fields.constants';
import type { FieldWrite, SaveField } from './save-field.type';

const cellAfter = (block: Uint8Array, field: SaveField, value: number): number => {
  if (field.kind !== 'flag') return value;
  const mask = field.mask ?? 0;
  const cell = readCell(block, field);
  return value === 0 ? cell & ~mask : cell | mask;
};

const writeField = (block: Uint8Array, field: SaveField, value: number): readonly FieldWrite[] => {
  const wide = fieldWidth(field) === WORD_WIDTH;
  const cell = cellAfter(block, field, value) & (wide ? WORD_MASK : BYTE_MASK);
  const low = { offset: field.offset, after: cell & BYTE_MASK };
  return wide ? [low, { offset: field.offset + 1, after: cell >> BYTE_BITS }] : [low];
};

export { writeField };
