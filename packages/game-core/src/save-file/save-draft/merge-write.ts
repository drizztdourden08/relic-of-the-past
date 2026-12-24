/* @layer bridge-wasm @kind logic */
import { fieldsAtOffset } from '../save-fields/fields-at-offset';
import type { ByteWrite, ChangeRequest } from './save-draft.type';

const holdsBits = (offset: number): boolean => fieldsAtOffset(offset).some(({ kind, bits }) => kind === 'flag' || bits === true);

const mergeWrite = (block: Uint8Array, { offset, before, after }: ByteWrite): ChangeRequest['writes'][number] => {
  if (!holdsBits(offset)) return { offset, after };
  const changed = before ^ after;
  return { offset, after: ((block[offset] ?? 0) & ~changed) | (after & changed) };
};

export { mergeWrite };
