/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import { exitNow } from './exit-now';

const shutSince = (core: DevCore, exit: HandExit, screenId: string | null): string => {
  const now = exitNow(core, exit, screenId);
  return now?.opens ? `. The door is shut now (${now.state}): it opens by ${now.opens}` : '';
};

export { shutSince };
