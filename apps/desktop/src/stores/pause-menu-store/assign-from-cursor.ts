/* @layer renderer-stores @kind logic */
import type { SlotIndex, PauseContext, PauseState } from '@rotp/game-data';
import { planAssignment } from '@rotp/game-data';
import { useControlSchemeStore } from '../control-scheme-store';

const assignFromCursor = (state: PauseState, slot: SlotIndex, ctx: PauseContext): boolean => {
  const { assignments, bindings, setAssignments } = useControlSchemeStore.getState();
  const slots = (bindings?.slots ?? []).map(({ index }) => index);
  const plan = planAssignment(state, ctx, { assignments, slot, slots });
  if (plan.outcome !== 'assign') return plan.outcome === 'refused';
  setAssignments(plan.assignments);
  return false;
};

export { assignFromCursor };
