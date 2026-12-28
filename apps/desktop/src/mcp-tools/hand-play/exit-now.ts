/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import { readLiveScreen } from './read-live-screen';

const exitNow = (core: DevCore, { id }: HandExit, screenId: string | null): HandExit | null => {
  try {
    const quarter = readLiveScreen(core).quarters.find((candidate) => candidate.screenId === screenId);
    return quarter?.screen.exits.find((exit) => exit.id === id) ?? null;
  } catch {
    return null;
  }
};

export { exitNow };
