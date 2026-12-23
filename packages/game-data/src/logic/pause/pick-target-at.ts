/* @layer shared-game @kind logic */
import type { AssignTarget, PauseContext, PauseState } from './pause.type';
import { assignTargetAt } from './assign-target-at';
import { confirmTargetAt } from './confirm-target-at';

const isOwned = (target: AssignTarget, ctx: PauseContext): boolean =>
  target.kind !== 'item' || Boolean(ctx.owned[target.hudItem - 1]);

const pickTargetAt = (state: PauseState, ctx: PauseContext): AssignTarget | null => {
  if (!ctx.slotCount || confirmTargetAt(state, ctx)) return null;
  const target = assignTargetAt(state, ctx);
  return target && isOwned(target, ctx) ? target : null;
};

export { pickTargetAt };
