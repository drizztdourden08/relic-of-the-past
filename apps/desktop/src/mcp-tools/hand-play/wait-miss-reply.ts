/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ASLEEP_TEXT } from './asleep-text.constants';
import { isAsleep } from './is-asleep';
import { sceneText } from './scene-text';
import { waitMissText } from './wait-miss-text';
import type { WaitMiss, WaitMissReply } from './wait-miss-text.type';
import { PLAY_CONDITION } from './wait-until-tool.constants';

const waitMissReply = (core: DevCore, miss: WaitMiss): WaitMissReply => {
  const { condition, frames, limit } = miss;
  const isBedWait = condition === PLAY_CONDITION && isAsleep(core);
  const framesLeft = Math.max(0, limit - frames);
  const partial = framesLeft > 0 && !isBedWait;
  const scene = condition === PLAY_CONDITION ? sceneText(core, devTeleport.playState(core)) : null;
  const error = isBedWait ? ASLEEP_TEXT : [waitMissText(miss), scene].filter((part) => part !== null).join('. ');
  return { ok: false, error, condition, met: false, partial, frames, framesLeft };
};

export { waitMissReply };
