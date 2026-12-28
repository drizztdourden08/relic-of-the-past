/* @layer renderer-lib @kind logic */
import { buildItemCells } from '@rotp/game-data';
import { NO_ASSIGNMENT, hudSlotScope } from '@rotp/hud';
import { amountOf } from './menu-data';
import type { SlotScopeInput } from './slot-content.type';

const slotScope = ({ slots, assignments, items, bottles, shared, counts }: SlotScopeInput): Record<string, number> => {
  const owned = new Set(buildItemCells(items, bottles, shared).filter((cell) => cell.owned).map((cell) => cell.hudItem));
  return hudSlotScope(slots.map(({ index }) => {
    const held = assignments[index] ?? NO_ASSIGNMENT;
    const isItem = held.kind === 'item';
    const isOwned = isItem && owned.has(held.hudItem);
    const carried = isItem ? amountOf({ hud: counts }, held.hudItem, isOwned) : {};
    return {
      slot: index,
      action: held.kind === 'action',
      filled: isItem ? isOwned : held.kind !== 'none',
      amount: 'amount' in carried ? carried.amount : null,
    };
  }));
};

export { slotScope };
