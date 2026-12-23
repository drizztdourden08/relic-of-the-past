/* @layer renderer-components @kind logic */
import { readField, writeField } from '@rotp/game-core';
import type { NewChange } from '@rotp/game-core';
import type { FieldTarget } from '../ItemsTab.type';

/** One change that sets every field of the list that holds another value; null when the block already matches. */
const bulkChange = (block: Uint8Array, labelKey: string, targets: readonly FieldTarget[]): NewChange | null => {
  const writes = targets
    .filter(([field, value]) => readField(block, field) !== value)
    .flatMap(([field, value]) => writeField(block, field, value));
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, writes };
};

export { bulkChange };
