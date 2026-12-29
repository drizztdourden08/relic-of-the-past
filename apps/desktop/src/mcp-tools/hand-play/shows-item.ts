/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import type { ItemPick } from './hand-play.type';
import { ITEM_RAM, SHARED_SLOT_VALUES } from './item-menu.constants';

const showsItem = (core: DevCore, { item, slot }: ItemPick): boolean => {
  const value = devMemory.read(core, 'ram', ITEM_RAM + slot - 1);
  const wanted = SHARED_SLOT_VALUES[item];
  return wanted ? wanted.includes(value) : value !== 0;
};

export { showsItem };
