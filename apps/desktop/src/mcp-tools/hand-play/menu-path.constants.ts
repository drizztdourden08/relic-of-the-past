/* @layer renderer-app @kind constants */
import { ITEM_SLOTS } from './ground-items.constants';
import type { MenuMove } from './menu-path.type';

const MENU_SLOT_COUNT = 20;
const MENU_ORDER_RAM = 0x225;
const BOTTLE_SLOT = ITEM_SLOTS.bottle;
const BOTTLE_LEAVE_COST = 5;

const SIDE_MOVES: readonly MenuMove[] = [{ button: 'Right', step: 1 }, { button: 'Left', step: -1 }];
const ROW_MOVES: readonly MenuMove[] = [{ button: 'Down', step: 5 }, { button: 'Up', step: -5 }];

export { BOTTLE_LEAVE_COST, BOTTLE_SLOT, MENU_ORDER_RAM, MENU_SLOT_COUNT, ROW_MOVES, SIDE_MOVES };
