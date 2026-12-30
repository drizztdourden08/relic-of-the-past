/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { readGameState } from '@rotp/game-core';
import { find } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { getSessionState } from '@app/game/randomizer-client';
import { isShelfInView } from './is-shelf-in-view';

const createShownShelves = () => {
  let seed: string | undefined;
  let shown = new Set<CheckId>();

  const ofSeed = (): Set<CheckId> => {
    const now = getSessionState().placement?.seed;
    if (now !== seed) shown = new Set();
    seed = now;
    return shown;
  };

  return {
    look: (core: DevCore): void => {
      const { screenId, indoors } = readGameState(core);
      if (!indoors || screenId === null) return;
      const held = ofSeed();
      for (const check of find('check', ({ kind, screenId: at }) => kind === 'shop-slot' && at === screenId)) {
        if (!held.has(check.id) && isShelfInView(core, check)) held.add(check.id);
      }
    },
    has: (id: CheckId): boolean => ofSeed().has(id),
  };
};

const shownShelves = createShownShelves();

export { shownShelves };
