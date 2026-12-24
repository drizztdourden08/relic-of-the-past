/* @layer renderer-hud @kind logic */
import type { MenuGame } from '@app/hud/menu-data';
import { sameTarget, slotTargetOf } from '@app/hud/menu-data';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import type { SlotChoice } from './assign-slot.type';

const assignSlot = ({ list, entry, slot }: SlotChoice, { slots }: MenuGame): void => {
  const target = slotTargetOf(list, entry);
  if (!target || !slots.some(({ index }) => index === slot)) return;
  const { assignments, clearAssignment, setAssignment } = useControlSchemeStore.getState();
  slots.filter(({ index }) => index !== slot && sameTarget(assignments[index], target))
    .forEach(({ index }) => clearAssignment(index));
  setAssignment(slot, target);
};

export { assignSlot };
