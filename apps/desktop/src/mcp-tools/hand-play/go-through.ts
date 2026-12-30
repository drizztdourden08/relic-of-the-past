/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { TeleportReport } from '@rotp/game-core';
import { WALK_STEP, worldTile } from '@rotp/navigation';
import { boxStop } from './box-stop';
import { buttonMask } from './direction-mask';
import type { CrossOutcome, CrossRequest, CrossRun, CrossStop } from './go-through.type';
import { HALT_STOPS } from './halt-stops.constants';
import { holeMask } from './hole-mask';
import { EDGE_ORIGIN, EXIT_CHUNK_FRAMES, EXIT_PASS_TILES, EXIT_STALL_FRAMES } from './hand-play.constants';
import { isCarried } from './is-carried';
import { laneMask } from './lane-mask';
import { quarterKey } from './quarter-key';
import { screenKey } from './screen-key';

const isPast = ({ live, exit, walk }: CrossRequest, report: TeleportReport): boolean => {
  const tile = worldTile(live.screen.origin, report.world);
  const step = WALK_STEP[walk];
  return (tile.row - exit.tile.row) * step.row + (tile.col - exit.tile.col) * step.col >= EXIT_PASS_TILES;
};

const stopOf = (request: CrossRequest, report: TeleportReport, transitions: number): CrossStop | null => {
  const halt = HALT_STOPS[report.code];
  if (halt) return halt;
  const keyOf = request.exit.origin === EDGE_ORIGIN ? quarterKey : screenKey;
  if (keyOf(report) !== keyOf(request.live.report)) return 'changed';
  if (report.code === TELEPORT_CODE.dialogOrMenu) return boxStop(request.core);
  if (report.code !== TELEPORT_CODE.ok) return 'not-in-play';
  return request.exit.sameRoom && (transitions > 0 || isPast(request, report)) ? 'passed' : null;
};

const spentStop = ({ pad, limit }: CrossRequest, { frames, still }: CrossRun): CrossStop | null => {
  if (still >= EXIT_STALL_FRAMES) return 'blocked';
  if (pad.isOutOfTime()) return 'time-limit';
  return frames >= limit ? 'frame-limit' : null;
};

const goThrough = async (request: CrossRequest): Promise<CrossOutcome> => {
  const { core, pad, walk } = request;
  const mask = buttonMask(walk);
  const run: CrossRun = { frames: 0, transitions: 0, still: 0 };
  for (;;) {
    const before = devTeleport.playState(core).world;
    if (!(await pad.hold(holeMask(request, before) ?? (mask | laneMask(request, before)), EXIT_CHUNK_FRAMES))) return { reason: 'core-stopped', ...run };
    run.frames += EXIT_CHUNK_FRAMES;
    let report = devTeleport.playState(core);
    if (report.code === TELEPORT_CODE.transition) {
      report = devTeleport.wait(core);
      run.frames += report.framesRun;
      run.transitions += 1;
    }
    const stop = stopOf(request, report, run.transitions);
    if (stop) return { reason: stop, frames: run.frames, transitions: run.transitions };
    const isStill = before.x === report.world.x && before.y === report.world.y && !isCarried(core);
    run.still = isStill ? run.still + EXIT_CHUNK_FRAMES : 0;
    const spent = spentStop(request, run);
    if (spent) return { reason: spent, frames: run.frames, transitions: run.transitions };
  }
};

export { goThrough };
