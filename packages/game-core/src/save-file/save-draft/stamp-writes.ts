/* @layer bridge-wasm @kind logic */
import { BYTE_MASK } from '../save-fields/save-fields.constants';
import type { ByteWrite, ChangeRequest } from './save-draft.type';

const stampWrites = (block: Uint8Array, writes: ChangeRequest['writes']): ByteWrite[] => {
  const stamped: ByteWrite[] = [];
  for (const { offset, after } of writes) {
    const before = block[offset];
    const value = after & BYTE_MASK;
    if (before === undefined || before === value) continue;
    block[offset] = value;
    stamped.push({ offset, before, after: value });
  }
  return stamped;
};

export { stampWrites };
