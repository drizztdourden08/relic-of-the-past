/* @layer renderer-lib @kind logic */
import { buildItemCells } from '@rotp/game-data';
import type { SlotAssignment } from '@rotp/game-data';
import { NO_ASSIGNMENT, hudSlotScope } from '@rotp/hud';
import { amountOf } from './menu-data';
import type { SlotScopeInput } from './slot-content.type';

const isFilled = (kind: SlotAssignment['kind'], { isOwned, swordTier }: { isOwned: boolean; swordTier: number }): boolean => {
  if (kind === 'item') return isOwned;
  return kind === 'sword' ? swordTier > 0 : kind !== 'none';
};

const slotScope = ({ slots, assignments, items, bottles, shared, swordTier, counts }: SlotScopeInput): Record<string, number> => {
  const owned = new Set(buildItemCells(items, bottles, shared).filter((cell) => cell.owned).map((cell) => cell.hudItem));
  return hudSlotScope(slots.map(({ index }) => {
    const held = assignments[index] ?? NO_ASSIGNMENT;
    const isItem = held.kind === 'item';
    const isOwned = isItem && owned.has(held.hudItem);
    const carried = isItem ? amountOf({ hud: counts }, held.hudItem, isOwned) : {};
    return {
      slot: index,
      action: held.kind === 'action',
      filled: isFilled(held.kind, { isOwned, swordTier }),
      amount: 'amount' in carried ? carried.amount : null,
    };
  }));
};

export { slotScope };
