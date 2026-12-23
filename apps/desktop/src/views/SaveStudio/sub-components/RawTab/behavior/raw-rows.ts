/* @layer renderer-components @kind logic */
import { ALL_SAVE_FIELDS, fieldWidth, fieldsAtOffset } from '@rotp/game-core';
import type { RawRow } from '../RawTab.type';

/** The catalogue of a block of length bytes, by offset: one row per named field, and one per byte no field names. */
const rawRows = (length: number): RawRow[] => {
  const named = ALL_SAVE_FIELDS.map((field): RawRow => ({ key: field.id, offset: field.offset, width: fieldWidth(field), field }));
  const unnamed = Array.from({ length }, (_, offset) => offset)
    .filter((offset) => fieldsAtOffset(offset).length === 0)
    .map((offset): RawRow => ({ key: `byte-${offset}`, offset, width: 1, field: null }));
  return [...named, ...unnamed].sort((a, b) => a.offset - b.offset);
};

export { rawRows };
