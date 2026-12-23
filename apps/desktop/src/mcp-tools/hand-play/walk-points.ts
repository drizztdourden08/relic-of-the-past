/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, Point, TeleportReport } from '@rotp/game-core';
import { buttonMask } from './direction-mask';
import {
  ARRIVE_PX, MAX_HOLD_FRAMES, PX_PER_HOLD_FRAME, STALL_LIMIT, WALK_FRAME_LIMIT,
} from './hand-play.constants';
import type { Pad, WalkOutcome, WalkStop } from './hand-play.type';
import { screenKey } from './screen-key';

interface WalkRun {
  core: DevCore;
  pad: Pad;
  key: string;
  frames: number;
  stalls: number;
}

const AXIS_BUTTONS = {
  x: { back: 'Left', forth: 'Right' },
  y: { back: 'Up', forth: 'Down' },
} as const;

const settled = (run: WalkRun): TeleportReport => {
  const report = devTeleport.playState(run.core);
  if (report.code !== TELEPORT_CODE.transition) return report;
  const waited = devTeleport.wait(run.core);
  run.frames += waited.framesRun;
  return waited;
};

const stopOf = (report: TeleportReport, key: string): WalkStop | null => {
  if (screenKey(report) !== key) return 'screen-changed';
  if (report.code === TELEPORT_CODE.dialogOrMenu) return 'dialogue';
  return report.code === TELEPORT_CODE.ok ? null : 'not-in-play';
};

const moveFor = (gapX: number, gapY: number, stalls: number): { mask: number; frames: number } => {
  const alongX = Math.abs(gapX) >= Math.abs(gapY);
  const other = alongX ? Math.abs(gapY) : Math.abs(gapX);
  const useX = stalls % 2 === 1 && other > ARRIVE_PX ? !alongX : alongX;
  const gap = useX ? gapX : gapY;
  const buttons = AXIS_BUTTONS[useX ? 'x' : 'y'];
  const name = gap < 0 ? buttons.back : buttons.forth;
  const frames = Math.max(1, Math.min(MAX_HOLD_FRAMES, Math.floor(Math.abs(gap) / PX_PER_HOLD_FRAME)));
  return { mask: buttonMask(name), frames };
};

const walkOne = async (run: WalkRun, point: Point): Promise<WalkStop | null> => {
  for (;;) {
    const report = settled(run);
    const stop = stopOf(report, run.key);
    if (stop) return stop;
    const gapX = point.x - report.world.x;
    const gapY = point.y - report.world.y;
    if (Math.abs(gapX) <= ARRIVE_PX && Math.abs(gapY) <= ARRIVE_PX) return null;
    if (run.frames >= WALK_FRAME_LIMIT) return 'frame-limit';
    const move = moveFor(gapX, gapY, run.stalls);
    if (!(await run.pad.hold(move.mask, move.frames))) return 'core-stopped';
    run.frames += move.frames;
    const after = devTeleport.playState(run.core).world;
    run.stalls = after.x === report.world.x && after.y === report.world.y ? run.stalls + 1 : 0;
    if (run.stalls >= STALL_LIMIT) return 'blocked';
  }
};

const walkPoints = async (core: DevCore, pad: Pad, points: readonly Point[]): Promise<WalkOutcome> => {
  const run: WalkRun = { core, pad, key: screenKey(devTeleport.playState(core)), frames: 0, stalls: 0 };
  for (const point of points) {
    const stop = await walkOne(run, point);
    if (stop) return { reason: stop, frames: run.frames, end: devTeleport.playState(core).world };
  }
  return { reason: 'arrived', frames: run.frames, end: devTeleport.playState(core).world };
};

export { walkPoints };
