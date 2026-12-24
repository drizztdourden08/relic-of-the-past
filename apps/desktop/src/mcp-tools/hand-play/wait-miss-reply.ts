/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { ASLEEP_TEXT } from './asleep-text.constants';
import { isAsleep } from './is-asleep';
import { waitMissText } from './wait-miss-text';
import type { WaitMiss, WaitMissReply } from './wait-miss-text.type';
import { PLAY_CONDITION } from './wait-until-tool.constants';

const waitMissReply = (core: DevCore, miss: WaitMiss): WaitMissReply => {
  const { condition, frames, limit } = miss;
  const isBedWait = condition === PLAY_CONDITION && isAsleep(core);
  const framesLeft = Math.max(0, limit - frames);
  const partial = framesLeft > 0 && !isBedWait;
  const error = isBedWait ? ASLEEP_TEXT : waitMissText(miss);
  return { ok: false, error, condition, met: false, partial, frames, framesLeft };
};

export { waitMissReply };
