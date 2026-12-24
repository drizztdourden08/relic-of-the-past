/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { Point, TeleportReport } from '@rotp/game-core';
import { boxStop } from './box-stop';
import { buttonMask } from './direction-mask';
import {
  ARRIVE_PX, MAX_HOLD_FRAMES, PX_PER_HOLD_FRAME, STALL_LIMIT, STEER_PX, STEER_STALLS,
} from './hand-play.constants';
import type { WalkStop } from './hand-play.type';
import { linkHurt } from './link-hurt';
import { WATCH_FRAMES } from './press-watch.constants';
import { screenKey } from './screen-key';
import { AXIS_BUTTONS, CUT_CODES } from './walk-points.constants';
import type { WalkEnd, WalkMove, WalkOrder, WalkRun } from './walk-points.type';

const settled = (run: WalkRun): TeleportReport => {
  const report = devTeleport.playState(run.core);
  if (report.code !== TELEPORT_CODE.transition) return report;
  const waited = devTeleport.wait(run.core);
  run.frames += waited.framesRun;
  return waited;
};

const stopOf = ({ core, key }: WalkRun, report: TeleportReport): WalkStop | null => {
  if (screenKey(report) !== key) return 'screen-changed';
  if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(core);
  return report.code === TELEPORT_CODE.ok ? null : 'not-in-play';
};

const moveFor = (gapX: number, gapY: number, stalls: number): WalkMove => {
  const alongX = Math.abs(gapX) >= Math.abs(gapY);
  const other = alongX ? Math.abs(gapY) : Math.abs(gapX);
  const useX = stalls % 2 === 1 && other > 0 ? !alongX : alongX;
  const gap = useX ? gapX : gapY;
  const buttons = AXIS_BUTTONS[useX ? 'x' : 'y'];
  const name = gap < 0 ? buttons.back : buttons.forth;
  const frames = Math.max(1, Math.min(MAX_HOLD_FRAMES, Math.floor(Math.abs(gap) / PX_PER_HOLD_FRAME)));
  return { mask: buttonMask(name), frames };
};

const isWithin = (gapX: number, gapY: number, reach: number): boolean =>
  Math.abs(gapX) <= reach && Math.abs(gapY) <= reach;

const isCut = ({ core, key }: WalkRun): boolean => {
  const now = devTeleport.playState(core);
  return CUT_CODES.has(now.code) || screenKey(now) !== key;
};

const holdMove = async (run: WalkRun, { mask, frames }: WalkMove): Promise<boolean> => {
  for (let left = frames; left > 0; left -= WATCH_FRAMES) {
    const chunk = Math.min(left, WATCH_FRAMES);
    if (!(await run.pad.hold(mask, chunk))) return false;
    run.frames += chunk;
    if (isCut(run)) return true;
  }
  return true;
};

const isSamePixel = (one: Point, other: Point): boolean => one.x === other.x && one.y === other.y;

const walkOne = async (run: WalkRun, point: Point): Promise<WalkStop | null> => {
  for (;;) {
    const report = settled(run);
    const stop = stopOf(run, report);
    if (stop) return stop;
    const gapX = point.x - report.world.x;
    const gapY = point.y - report.world.y;
    const reach = run.stalls >= STEER_STALLS ? ARRIVE_PX : STEER_PX;
    if (isWithin(gapX, gapY, reach)) return null;
    if (run.stalls >= STALL_LIMIT) return 'blocked';
    if (run.pad.isOutOfTime()) return 'time-limit';
    if (run.frames >= run.limit) return 'frame-limit';
    if (!(await holdMove(run, moveFor(gapX, gapY, run.stalls)))) return 'core-stopped';
    run.heartsLost();
    run.stalls = isSamePixel(devTeleport.playState(run.core).world, report.world) ? run.stalls + 1 : 0;
  }
};

const walkEnd = ({ core, frames, heartsLost }: WalkRun, stop: WalkStop | null): WalkEnd =>
  ({ stop, frames, end: devTeleport.playState(core).world, heartsLost: heartsLost() });

const walkPoints = async ({ core, pad, points, limit }: WalkOrder): Promise<WalkEnd> => {
  const run: WalkRun = {
    core, pad, limit, key: screenKey(devTeleport.playState(core)), frames: 0, stalls: 0, heartsLost: linkHurt(core),
  };
  for (const point of points) {
    const stop = await walkOne(run, point);
    run.stalls = 0;
    if (stop) return walkEnd(run, stop);
  }
  return walkEnd(run, null);
};

export { walkPoints };
