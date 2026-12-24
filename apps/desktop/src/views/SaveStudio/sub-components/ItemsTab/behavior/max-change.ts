/* @layer renderer-components @kind logic */
import type { ChangeRequest } from '@rotp/game-core';
import { ARROW_LIMIT, BOMB_LIMIT, capacityOf } from '@rotp/navigation';
import {
  ARROWS_ID, BOMBS_ID, FULL_MAGIC, HEALTH_CAPACITY_ID, HEALTH_ID, MAGIC_ID, MAX_KEY, RUPEES_ID, RUPEES_SHOWN_ID, SAFE_RUPEES,
} from '../ItemsTab.constants';
import { bulkChange } from './bulk-change';
import { fieldTarget } from './field-target';
import { valueOf } from './value-of';

const maxChange = (block: Uint8Array): ChangeRequest | null => {
  const rupees = Math.max(valueOf(block, RUPEES_ID), SAFE_RUPEES);
  return bulkChange(block, MAX_KEY, [
    ...fieldTarget(RUPEES_ID, rupees),
    ...fieldTarget(RUPEES_SHOWN_ID, rupees),
    ...fieldTarget(BOMBS_ID, capacityOf(block, BOMB_LIMIT)),
    ...fieldTarget(ARROWS_ID, capacityOf(block, ARROW_LIMIT)),
    ...fieldTarget(HEALTH_ID, valueOf(block, HEALTH_CAPACITY_ID)),
    ...fieldTarget(MAGIC_ID, FULL_MAGIC),
  ]);
};

export { maxChange };
