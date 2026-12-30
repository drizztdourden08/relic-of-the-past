/* @layer renderer-hud @kind logic */
import { placeAssignment, placeCancel } from '@rotp/game-data';
import type { MenuGame } from '@app/hud/menu-data';
import { slotTargetOf } from '@app/hud/menu-data';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import type { SlotChoice } from './assign-slot.type';

const assignSlot = ({ list, entry, slot }: SlotChoice, game: MenuGame): void => {
  const target = slotTargetOf(list, entry);
  const slots = game.slots.map(({ index }) => index);
  if (!target || !slots.includes(slot)) return;
  const { assignments, setAssignments } = useControlSchemeStore.getState();
  const placement = { assignments, slot, slots };
  const placed = target.kind === 'cancel' ? placeCancel(placement) : placeAssignment({ ...placement, target });
  if (placed) setAssignments(placed);
};

export { assignSlot };
