/* @layer renderer-components @kind logic */
import { ALL_SAVE_FIELDS } from '@rotp/game-core';
import type { NewChange } from '@rotp/game-core';
import { CLEAR_KEY, TAB_GROUPS } from '../ItemsTab.constants';
import type { FieldTarget } from '../ItemsTab.type';
import { bulkChange } from './bulk-change';

/** Every item, bottle and piece of gear at zero. The ability bits follow through the linked writes. */
const clearChange = (block: Uint8Array): NewChange | null => bulkChange(
  block,
  CLEAR_KEY,
  ALL_SAVE_FIELDS.filter((field) => TAB_GROUPS.has(field.group) && field.kind !== 'flag').map((field): FieldTarget => [field, 0]),
);

export { clearChange };
