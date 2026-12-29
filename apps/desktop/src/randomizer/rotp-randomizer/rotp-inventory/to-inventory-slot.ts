/* @layer renderer-app @kind logic */
import type { InventorySlot as BrockSlot } from '@drizztdourden08/brock-randomizer';
import type { InventorySlot as RotpSlot } from '@rotp/game-data';
import { slotItemName } from '@app/game/record-text';
import { BOTTLE_ITEM, BOTTLE_MARKS } from '@app/game/tracker/bridge/bottle-marks.constants';
import { textOf } from '@app/shell/text-bridge';
import { tierLabelsOf } from './tier-labels-of';

const toInventorySlot = (slot: RotpSlot): BrockSlot => {
  const tiers = [...slot.trackerItemIds].reverse();
  return {
    id: tiers[0] ?? slot.sprite,
    get label() {
      return slotItemName(tiers, textOf(slot.displayName));
    },
    tiers: tiers.includes(BOTTLE_ITEM) ? [...tiers, ...BOTTLE_MARKS] : tiers,
    get tierLabels() {
      return tierLabelsOf(tiers, textOf(slot.displayName));
    },
  };
};

export { toInventorySlot };
