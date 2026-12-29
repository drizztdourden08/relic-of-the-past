/* @layer renderer-components @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import { whenCoreReady } from '@rotp/game-core';

const openWhenRunning = (screen: string): void => {
  void whenCoreReady().then(() => nav.open(screen));
};

export { openWhenRunning };
