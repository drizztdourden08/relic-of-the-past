/* @layer bridge-wasm @kind logic */
import { readField } from '../save-fields/read-field';
import type { SaveField } from '../save-fields/save-field.type';
import { writeField } from '../save-fields/write-field';
import { SET_LABEL_KEY } from './save-draft.constants';
import type { ChangeRequest } from './save-draft.type';

const fieldChange = (block: Uint8Array, field: SaveField, value: number, labelKey: string = SET_LABEL_KEY): ChangeRequest => ({
  cause: 'edit',
  labelKey,
  fieldId: field.id,
  labelArgs: { from: readField(block, field), to: value },
  writes: writeField(block, field, value),
});

export { fieldChange };
