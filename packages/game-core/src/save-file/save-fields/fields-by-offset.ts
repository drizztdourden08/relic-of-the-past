/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS } from './all-save-fields.constants';
import { fieldWidth } from './field-width';
import type { SaveField } from './save-field.type';

const buildIndex = (): ReadonlyMap<number, readonly SaveField[]> => {
  const index = new Map<number, SaveField[]>();
  for (const field of ALL_SAVE_FIELDS) {
    for (let byte = 0; byte < fieldWidth(field); byte += 1) {
      const at = field.offset + byte;
      index.set(at, [...(index.get(at) ?? []), field]);
    }
  }
  return index;
};

const memo: { index: ReadonlyMap<number, readonly SaveField[]> | null } = { index: null };

const fieldsByOffset = (): ReadonlyMap<number, readonly SaveField[]> => {
  memo.index ??= buildIndex();
  return memo.index;
};

export { fieldsByOffset };
