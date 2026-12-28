/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ITEM_SLOTS } from './ground-items.constants';
import type { ItemPick } from './hand-play.type';
import { BOTTLE_COUNT, BOTTLES_RAM, ITEM_RAM, SHARED_SLOT_RECORDS } from './item-menu.constants';
import { showsItem } from './shows-item';

const ownsItem = (core: DevCore, { item, slot }: ItemPick): boolean => {
  if (slot === ITEM_SLOTS.bottle) {
    return devMemory.readRange(core, 'ram', BOTTLES_RAM, BOTTLE_COUNT).some((contents) => contents !== 0);
  }
  if (showsItem(core, { item, slot })) return true;
  const record = SHARED_SLOT_RECORDS[item];
  if (!record || devMemory.read(core, 'ram', ITEM_RAM + slot - 1) === 0) return false;
  return (devMemory.read(core, 'ram', record.address) & record.bit) !== 0;
};

export { ownsItem };
