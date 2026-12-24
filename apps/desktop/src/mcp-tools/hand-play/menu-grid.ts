/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ITEM_RAM } from './item-menu.constants';
import { MENU_ORDER_RAM, MENU_SLOT_COUNT } from './menu-path.constants';
import type { MenuGrid } from './menu-path.type';

const menuGrid = (core: DevCore): MenuGrid => {
  const order = [...devMemory.readRange(core, 'ram', MENU_ORDER_RAM, MENU_SLOT_COUNT)];
  const slots = order[0] === 0 ? order.map((_, position) => position + 1) : order;
  const values = [...devMemory.readRange(core, 'ram', ITEM_RAM, MENU_SLOT_COUNT)];
  return { slots, owned: new Set(slots.filter((slot) => values[slot - 1] !== 0)) };
};

export { menuGrid };
