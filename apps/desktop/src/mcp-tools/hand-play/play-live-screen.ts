/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { LiveScreen } from './hand-play.type';
import { openPlay } from './open-play';
import { readLiveScreen } from './read-live-screen';

const playLiveScreen = (core: DevCore): LiveScreen => {
  openPlay(core);
  return readLiveScreen(core);
};

export { playLiveScreen };
