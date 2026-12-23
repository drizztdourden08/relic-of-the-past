/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ITEM_SLOTS } from './ground-items.constants';
import type { ItemPick } from './hand-play.type';
import { BOTTLE_COUNT, BOTTLES_RAM, ITEM_RAM, SHARED_SLOT_VALUES } from './item-menu.constants';

const ownsItem = (core: DevCore, { item, slot }: ItemPick): boolean => {
  if (slot === ITEM_SLOTS.bottle) {
    return devMemory.readRange(core, 'ram', BOTTLES_RAM, BOTTLE_COUNT).some((contents) => contents !== 0);
  }
  const value = devMemory.read(core, 'ram', ITEM_RAM + slot - 1);
  const wanted = SHARED_SLOT_VALUES[item];
  return wanted ? wanted.includes(value) : value !== 0;
};

export { ownsItem };
