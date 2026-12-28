/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import { boxStop } from '../box-stop';
import { buttonMask } from '../direction-mask';
import { pixelGap } from '../pixel-gap';
import { screenKey } from '../screen-key';
import { linkAir } from './link-air';
import { settled } from './settled';
import { walkOne } from './walk-one';
import { CROSS_HOLD_FRAMES, CROSS_PUSH_FRAMES, CROSS_REACH_PX, CROSS_SETTLE_FRAMES } from './walk.constants';
import type { LegStop, WalkLeg, WalkRun } from './walk.type';

type CrossLeg = Extract<WalkLeg, { kind: 'cross' }>;

const isUnderWay = ({ core }: WalkRun): boolean =>
  devTeleport.playState(core).code === TELEPORT_CODE.transition || linkAir.isOffGround(core);

const push = async (run: WalkRun, { walk, to }: CrossLeg): Promise<LegStop | null> => {
  const mask = buttonMask(walk);
  for (let pushed = 0; pushed < CROSS_PUSH_FRAMES; pushed += CROSS_HOLD_FRAMES) {
    if (!(await run.pad.hold(mask, CROSS_HOLD_FRAMES))) return 'core-stopped';
    run.frames += CROSS_HOLD_FRAMES;
    if (isUnderWay(run) || pixelGap(devTeleport.playState(run.core).world, to) <= CROSS_HOLD_FRAMES) return null;
  }
  return 'blocked';
};

const land = async (run: WalkRun): Promise<LegStop | null> => {
  for (let waited = 0; waited < CROSS_SETTLE_FRAMES; waited += CROSS_HOLD_FRAMES) {
    const report = settled(run);
    if (screenKey(report) !== run.key) return 'screen-changed';
    if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(run.core);
    if (report.code !== TELEPORT_CODE.ok) return 'not-in-play';
    if (!linkAir.isOffGround(run.core)) return null;
    if (!(await run.pad.hold(0, CROSS_HOLD_FRAMES))) return 'core-stopped';
    run.frames += CROSS_HOLD_FRAMES;
  }
  return 'not-in-play';
};

const crossOne = async (run: WalkRun, leg: CrossLeg): Promise<LegStop | null> => {
  const stop = await walkOne(run, leg.from) ?? await push(run, leg) ?? await land(run);
  if (stop) return stop;
  run.heartsLost();
  return pixelGap(devTeleport.playState(run.core).world, leg.to) <= CROSS_REACH_PX ? null : 'strayed';
};

export { crossOne };
