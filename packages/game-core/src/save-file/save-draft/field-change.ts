/* @layer bridge-wasm @kind logic */
import { readField } from '../save-fields/read-field';
import type { SaveField } from '../save-fields/save-field.type';
import { writeField } from '../save-fields/write-field';
import { SET_LABEL_KEY } from './save-draft.constants';
import type { NewChange } from './save-draft.type';

/** The change that sets one field, labelled with the value it replaces and the new one. */
const fieldChange = (block: Uint8Array, field: SaveField, value: number, labelKey: string = SET_LABEL_KEY): NewChange => ({
  cause: 'edit',
  labelKey,
  fieldId: field.id,
  labelArgs: { from: readField(block, field), to: value },
  writes: writeField(block, field, value),
});

export { fieldChange };
