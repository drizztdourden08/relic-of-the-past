/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS } from '../save-fields/all-save-fields.constants';
import { readField } from '../save-fields/read-field';
import type { SaveField } from '../save-fields/save-field.type';
import { writeField } from '../save-fields/write-field';
import { fieldValueFits } from './field-value-fits';
import { nearestFieldValue } from './nearest-field-value';
import { CLEAR_LABEL_KEY, OUT_OF_RANGE } from './save-draft.constants';
import type { SaveWarning, WarnBlock } from './save-draft.type';

const markOf = (block: Uint8Array, field: SaveField): SaveWarning[] => {
  const value = readField(block, field);
  if (fieldValueFits(field, value)) return [];
  const clear = { cause: 'edit' as const, labelKey: CLEAR_LABEL_KEY, fieldId: field.id, writes: writeField(block, field, nearestFieldValue(field, value)) };
  return [{ fieldId: field.id, offset: field.offset, code: OUT_OF_RANGE, args: { value }, clear }];
};

const rangeMarks: WarnBlock = (block) => ALL_SAVE_FIELDS.flatMap((field) => markOf(block, field));

export { rangeMarks };
