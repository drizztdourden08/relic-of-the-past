/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { Point, TeleportReport } from '@rotp/game-core';
import { boxStop } from '../box-stop';
import { buttonMask } from '../direction-mask';
import { ARRIVE_PX, MAX_HOLD_FRAMES, PX_PER_HOLD_FRAME, STALL_LIMIT, STEER_PX, STEER_STALLS } from '../hand-play.constants';
import type { WalkStop } from '../hand-play.type';
import { screenKey } from '../screen-key';
import { holdMove } from './hold-move';
import { linkAir } from './link-air';
import { settled } from './settled';
import { waitOut } from './wait-out';
import { AXIS_BUTTONS, SWIM_ARRIVE_PX, SWIM_HOLD_FRAMES, SWIM_STALL_LIMIT } from './walk.constants';
import type { LegStop, WalkMove, WalkRun } from './walk.type';

const stopOf = ({ core, key }: WalkRun, report: TeleportReport): WalkStop | null => {
  if (screenKey(report) !== key) return 'screen-changed';
  if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(core);
  return report.code === TELEPORT_CODE.ok ? null : 'not-in-play';
};

const moveFor = (gapX: number, gapY: number, stalls: number, swims: boolean): WalkMove => {
  const alongX = Math.abs(gapX) >= Math.abs(gapY);
  const other = alongX ? Math.abs(gapY) : Math.abs(gapX);
  const useX = stalls % 2 === 1 && other > 0 && !swims ? !alongX : alongX;
  const gap = useX ? gapX : gapY;
  const buttons = AXIS_BUTTONS[useX ? 'x' : 'y'];
  const frames = Math.max(1, Math.min(MAX_HOLD_FRAMES, Math.floor(Math.abs(gap) / PX_PER_HOLD_FRAME)));
  return { mask: buttonMask(gap < 0 ? buttons.back : buttons.forth), frames: swims ? SWIM_HOLD_FRAMES : frames };
};

const isWithin = (gapX: number, gapY: number, reach: number): boolean =>
  Math.abs(gapX) <= reach && Math.abs(gapY) <= reach;

const reachOf = (run: WalkRun, swims: boolean): number => {
  if (swims) return SWIM_ARRIVE_PX;
  return run.stalls >= STEER_STALLS ? ARRIVE_PX : STEER_PX;
};

const spentStop = ({ stalls, pad, frames, limit }: WalkRun, swims: boolean): WalkStop | null => {
  if (stalls >= (swims ? SWIM_STALL_LIMIT : STALL_LIMIT)) return 'blocked';
  if (pad.isOutOfTime()) return 'time-limit';
  return frames >= limit ? 'frame-limit' : null;
};

const stallsAfter = ({ core, stalls }: WalkRun, before: Point): number => {
  const { world } = devTeleport.playState(core);
  return world.x === before.x && world.y === before.y ? stalls + 1 : 0;
};

const walkOne = async (run: WalkRun, point: Point): Promise<LegStop | null> => {
  run.stalls = 0;
  let held = 0;
  for (;;) {
    const before = run.frames;
    const report = settled(run);
    const stop = stopOf(run, report);
    if (stop) return stop;
    if (run.frames > before) return 'strayed';
    const wait = await waitOut(run, held);
    if (wait.stop) return wait.stop;
    held = wait.held;
    if (wait.waited) continue;
    const swims = linkAir.isSwimming(run.core);
    const gapX = point.x - report.world.x;
    const gapY = point.y - report.world.y;
    if (isWithin(gapX, gapY, reachOf(run, swims))) return null;
    const spent = spentStop(run, swims);
    if (spent) return spent;
    if (!(await holdMove(run, moveFor(gapX, gapY, run.stalls, swims)))) return 'core-stopped';
    run.heartsLost();
    run.stalls = stallsAfter(run, report.world);
  }
};

export { walkOne };
