/* @layer renderer-app @kind logic */
import { readGameState } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { ACTION_NEEDS } from './action-rules.constants';
import { linkStatus } from './link-status';
import { openPlay } from './open-play';

const actionRefusal = (core: DevCore, action: string): string | null => {
  if (action === 'interact' && readGameState(core).dialogueOpen) return null;
  openPlay(core);
  const link = linkStatus(core);
  return ACTION_NEEDS[action]?.find(({ holds }) => !holds(link))?.refusal ?? null;
};

export { actionRefusal };
