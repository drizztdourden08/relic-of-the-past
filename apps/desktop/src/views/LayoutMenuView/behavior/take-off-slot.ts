/* @layer renderer-hud @kind logic */
import { takeOffAssignment } from '@rotp/game-data';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';

const takeOffSlot = (slot: number): void => {
  const { assignments, setAssignments } = useControlSchemeStore.getState();
  const left = takeOffAssignment(assignments, slot);
  if (left) setAssignments(left);
};

export { takeOffSlot };
