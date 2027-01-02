/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, LiveSprite, TeleportReport } from '@rotp/game-core';
import type { NodeTest } from '@rotp/navigation';
import { BIG_ROCK, ARRIVE_PX } from '../hand-play.constants';
import { heldBy } from '../held-by';
import type { Pad, WalkOutcome, WalkStop } from '../hand-play.type';
import { linkHurt } from '../link-hurt';
import { liveName } from '../live-name';
import { pixelGap } from '../pixel-gap';
import { screenKey } from '../screen-key';
import { barredCells } from './barred-cells';
import { groundNow } from './ground-now';
import { linkAir } from './link-air';
import { runLegs } from './run-legs';
import { walkPlan } from './walk-plan';
import { DETOUR_PX, REPLANS, SWIM_ARRIVE_PX } from './walk.constants';
import type { WalkOrder, WalkPlan, WalkRun } from './walk.type';

const blockerText = (core: DevCore, sprite: LiveSprite | null): string | null =>
  (sprite ? `${liveName(core, sprite) ?? `sprite 0x${sprite.type.toString(16)}`} at ${sprite.world.x},${sprite.world.y}` : null);

const outcomeOf = (order: WalkOrder, run: WalkRun, plan: WalkPlan, stop: WalkStop | null): WalkOutcome => {
  const { world: end, layer }: TeleportReport = devTeleport.playState(order.core);
  const { point, live } = order;
  const isNear = Math.abs(end.x - point.x) <= ARRIVE_PX && Math.abs(end.y - point.y) <= ARRIVE_PX;
  const isThere = isNear || (plan.near.node.swims && pixelGap(end, point) <= SWIM_ARRIVE_PX * 2);
  const reason = stop ?? (isThere ? 'arrived' : 'nearest');
  return {
    reason,
    frames: run.frames,
    end,
    floor: layer,
    distance: pixelGap(end, point),
    heartsLost: run.heartsLost(),
    ...(reason === 'nearest' ? { misfit: live.probe.refusalAt(point) } : {}),
    aim: plan.aim,
  };
};

const holderOf = (core: DevCore, stop: WalkStop | null): Pick<WalkOutcome, 'by'> => {
  if (stop !== 'held') return {};
  return { by: linkAir.holdsBigRock(core) ? BIG_ROCK : heldBy(core) };
};

const detour = (order: WalkOrder, first: WalkPlan, isLearned: NodeTest): WalkPlan | null => {
  const ground = groundNow(order.core, order.live, isLearned);
  const next = ground ? walkPlan(order, ground) : null;
  return next && next.near.distance <= first.near.distance + DETOUR_PX ? next : null;
};

const mayTurn = (pad: Pad, turn: number): boolean => turn < REPLANS && !pad.isOutOfTime();

const endOf = (pad: Pad): WalkStop => (pad.isOutOfTime() ? 'time-limit' : 'blocked');

const walkToPoint = async (order: WalkOrder): Promise<WalkOutcome> => {
  const { core, pad, live, point } = order;
  const { world, layer } = devTeleport.playState(core);
  const barred = barredCells(core);
  const first = walkPlan(order, live.ground);
  if (!first) return { reason: 'no-path', frames: 0, heartsLost: 0, end: world, floor: layer, distance: pixelGap(world, point) };
  const run: WalkRun = {
    core, pad, limit: first.limit, key: screenKey(devTeleport.playState(core)), frames: 0, stalls: 0, heartsLost: linkHurt(core),
  };
  let plan = first;
  let by: string | null = null;
  for (let turn = 0; ; turn += 1) {
    const { stop, leg } = await runLegs(run, plan.legs);
    if (stop !== 'blocked' && stop !== 'strayed') return { ...outcomeOf(order, run, plan, stop), ...holderOf(core, stop) };
    if (stop === 'blocked' && leg) by = blockerText(core, barred.learn(leg)) ?? by;
    const next = mayTurn(pad, turn) ? detour(order, first, barred.test) : null;
    if (!next) return { ...outcomeOf(order, run, plan, endOf(pad)), by };
    plan = next;
    run.limit = run.frames + plan.limit;
  }
};

export { walkToPoint };
