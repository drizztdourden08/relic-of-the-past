/* @layer shared-game @kind logic */
import type { AssignPlan, PauseContext, PauseState, SlotLayout } from './pause.type';
import { assignTargetAt } from './assign-target-at';
import { placeAssignment } from './place-assignment';

const planAssignment = (state: PauseState, ctx: PauseContext, layout: SlotLayout): AssignPlan => {
  const target = assignTargetAt(state, ctx);
  if (!target) return { outcome: 'ignored' };
  if (target.kind === 'item' && !ctx.owned[target.hudItem - 1]) return { outcome: 'refused' };
  const assignments = placeAssignment({ ...layout, target });
  return assignments ? { outcome: 'assign', assignments } : { outcome: 'refused' };
};

export { planAssignment };
