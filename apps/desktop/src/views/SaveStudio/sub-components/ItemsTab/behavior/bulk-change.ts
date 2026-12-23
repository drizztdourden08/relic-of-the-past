/* @layer renderer-components @kind logic */
import { readField, writeField } from '@rotp/game-core';
import type { ChangeRequest } from '@rotp/game-core';
import type { FieldTarget } from '../ItemsTab.type';

const bulkChange = (block: Uint8Array, labelKey: string, targets: readonly FieldTarget[]): ChangeRequest | null => {
  const writes = targets
    .filter(([field, value]) => readField(block, field) !== value)
    .flatMap(([field, value]) => writeField(block, field, value));
  return writes.length === 0 ? null : { cause: 'bulk', labelKey, writes };
};

export { bulkChange };
