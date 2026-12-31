/* @layer renderer-hud @kind logic */
import { buildItemCells } from '@rotp/game-data';
import type { PauseCell } from '../../../compounds/PauseItemGrid';
import type { PauseMenuData } from '../../../hooks/hooks.type';
import { BOTTLE_ITEM_SLOT, FLUTE, SHARED_ITEM_COUNT, SHOVEL, TOOL_ITEM_SLOT } from '../PauseMenuView.constants';

const sharedCells = ({ items, bottles }: PauseMenuData): PauseCell[] =>
  items.slice(0, SHARED_ITEM_COUNT).map((value, slot) => ({
    slot, value: slot === BOTTLE_ITEM_SLOT ? bottles[value - 1] ?? 0 : value,
  }));

const splitCells = ({ items, bottles, shared }: PauseMenuData): PauseCell[] =>
  buildItemCells(items, bottles, shared).map(({ saveIndex: slot, owned }, index) => {
    if (!owned) return { slot, value: 0 };
    if (slot === TOOL_ITEM_SLOT) return { slot, value: index === TOOL_ITEM_SLOT ? FLUTE : SHOVEL };
    return { slot, value: (slot === BOTTLE_ITEM_SLOT ? bottles[index - SHARED_ITEM_COUNT] : items[slot]) ?? 0 };
  });

const pauseCells = (data: PauseMenuData): PauseCell[] => (data.separateBottles ? splitCells(data) : sharedCells(data));

export { pauseCells };
