/* @layer renderer-app @kind logic */
import { heldBy } from '../held-by';
import { WATCH_FRAMES } from '../press-watch.constants';
import { holdMove } from './hold-move';
import { linkAir } from './link-air';
import { HELD_FRAMES } from './walk.constants';
import type { LegStop, WalkRun, WalkWait } from './walk.type';

const idle = async (run: WalkRun): Promise<LegStop | null> =>
  ((await holdMove(run, { mask: 0, frames: WATCH_FRAMES })) ? null : 'core-stopped');

const waitOut = async (run: WalkRun, held: number): Promise<WalkWait> => {
  const { core, frames, limit } = run;
  if (heldBy(core)) {
    return { waited: true, stop: held >= HELD_FRAMES ? 'held' : await idle(run), held: held + WATCH_FRAMES };
  }
  if (linkAir.holdsBigRock(core)) return { waited: false, stop: 'held', held: 0 };
  if (!linkAir.isOffGround(core)) return { waited: false, stop: null, held: 0 };
  return { waited: true, stop: frames >= limit ? 'frame-limit' : await idle(run), held: 0 };
};

export { waitOut };
