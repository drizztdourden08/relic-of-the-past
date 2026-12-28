/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import { WATCH_FRAMES } from '../press-watch.constants';
import { screenKey } from '../screen-key';
import { CUT_CODES } from './walk.constants';
import type { WalkMove, WalkRun } from './walk.type';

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

export { holdMove };
