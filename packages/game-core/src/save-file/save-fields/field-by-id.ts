/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS } from './all-save-fields.constants';
import type { SaveField } from './save-field.type';

const memo: { index: ReadonlyMap<string, SaveField> | null } = { index: null };

const fieldById = (id: string): SaveField | null => {
  memo.index ??= new Map(ALL_SAVE_FIELDS.map((field) => [field.id, field]));
  return memo.index.get(id) ?? null;
};

export { fieldById };
