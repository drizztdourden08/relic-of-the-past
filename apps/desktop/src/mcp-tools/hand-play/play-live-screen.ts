/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { ASLEEP_TEXT } from './asleep-text.constants';
import type { LiveScreen } from './hand-play.type';
import { isAsleep } from './is-asleep';
import { openPlay } from './open-play';
import { readLiveScreen } from './read-live-screen';

const playLiveScreen = (core: DevCore): LiveScreen => {
  openPlay(core);
  if (isAsleep(core)) throw new Error(ASLEEP_TEXT);
  return readLiveScreen(core);
};

export { playLiveScreen };
