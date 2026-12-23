/* @layer renderer-components @kind logic */
import type { NewChange } from '@rotp/game-core';
import {
  ARROWS_ID, ARROW_CAPACITY, ARROW_UPGRADES_ID, BOMBS_ID, BOMB_CAPACITY, BOMB_UPGRADES_ID, FULL_MAGIC, HEALTH_CAPACITY_ID, HEALTH_ID,
  MAGIC_ID, MAX_KEY, RUPEES_ID, RUPEES_SHOWN_ID, SAFE_RUPEES,
} from '../ItemsTab.constants';
import { bulkChange } from './bulk-change';
import { capacityOf } from './capacity-of';
import { fieldTarget } from './field-target';
import { valueOf } from './value-of';

/** Rupees, bombs, arrows, health and magic at what the file can hold. A wallet above the safe ceiling is left as it is. */
const maxChange = (block: Uint8Array): NewChange | null => {
  const rupees = Math.max(valueOf(block, RUPEES_ID), SAFE_RUPEES);
  return bulkChange(block, MAX_KEY, [
    ...fieldTarget(RUPEES_ID, rupees),
    ...fieldTarget(RUPEES_SHOWN_ID, rupees),
    ...fieldTarget(BOMBS_ID, capacityOf(block, BOMB_CAPACITY, BOMB_UPGRADES_ID)),
    ...fieldTarget(ARROWS_ID, capacityOf(block, ARROW_CAPACITY, ARROW_UPGRADES_ID)),
    ...fieldTarget(HEALTH_ID, valueOf(block, HEALTH_CAPACITY_ID)),
    ...fieldTarget(MAGIC_ID, FULL_MAGIC),
  ]);
};

export { maxChange };
