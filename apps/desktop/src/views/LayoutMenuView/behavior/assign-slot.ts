/* @layer renderer-hud @kind logic */
import { placeAssignment } from '@rotp/game-data';
import type { MenuGame } from '@app/hud/menu-data';
import { slotTargetOf } from '@app/hud/menu-data';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import type { SlotChoice } from './assign-slot.type';

const assignSlot = ({ list, entry, slot }: SlotChoice, game: MenuGame): void => {
  const target = slotTargetOf(list, entry);
  const slots = game.slots.map(({ index }) => index);
  if (!target || !slots.includes(slot)) return;
  const { assignments, setAssignments } = useControlSchemeStore.getState();
  const placed = placeAssignment({ assignments, slot, target, slots });
  if (placed) setAssignments(placed);
};

export { assignSlot };
