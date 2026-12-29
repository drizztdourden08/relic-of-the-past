/* @layer renderer-components @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import { whenCoreReady } from '@rotp/game-core';
import { HIDE_AND_SEEK_SCREEN } from '@app/hide-draft';

const openWhenRunning = (): void => {
  void whenCoreReady().then(() => nav.open(HIDE_AND_SEEK_SCREEN));
};

export { openWhenRunning };
