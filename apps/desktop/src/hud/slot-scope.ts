/* @layer renderer-lib @kind logic */
import { buildItemCells } from '@rotp/game-data';
import { NO_ASSIGNMENT, hudSlotScope } from '@rotp/hud';
import { amountOf } from './menu-data';
import type { SlotScopeInput } from './slot-content.type';

const slotScope = ({ slots, assignments, items, bottles, counts }: SlotScopeInput): Record<string, number> => {
  const owned = new Set(buildItemCells(items, bottles).filter((cell) => cell.owned).map((cell) => cell.hudItem));
  return hudSlotScope(slots.map(({ index }) => {
    const held = assignments[index] ?? NO_ASSIGNMENT;
    const carried = held.kind === 'item' ? amountOf({ hud: counts }, held.hudItem, owned.has(held.hudItem)) : {};
    return { slot: index, action: held.kind === 'action', amount: 'amount' in carried ? carried.amount : null };
  }));
};

export { slotScope };
