/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { ASLEEP_TEXT } from './asleep-text.constants';
import type { LiveScreen } from './hand-play.type';
import { THROW_FIRST } from './hand-play.constants';
import { isAsleep } from './is-asleep';
import { openPlay } from './open-play';
import { readLiveScreen } from './read-live-screen';
import { linkAir } from './walk/link-air';

const playLiveScreen = (core: DevCore): LiveScreen => {
  openPlay(core);
  if (isAsleep(core)) throw new Error(ASLEEP_TEXT);
  if (linkAir.holdsBigRock(core)) throw new Error(`nothing was done: ${THROW_FIRST}`);
  return readLiveScreen(core);
};

export { playLiveScreen };
