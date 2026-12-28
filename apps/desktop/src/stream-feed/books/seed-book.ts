/* @layer renderer-lib @kind logic */
import type { SeedCardFacts } from '@rotp/run-record';
import { getActiveProfileId } from '@app/game';
import { getSessionState, subscribeSessionStore } from '@app/game/randomizer-client';
import { seedFactsFor } from '@app/game/run';
import { watchGameEvents } from '../sources/watch-game-events';
import { createOccasionBook } from './create-occasion-book';

const loadSeed = async (): Promise<SeedCardFacts | null> => {
  const profileId = getActiveProfileId();
  if (profileId === null) return null;
  return seedFactsFor(profileId).catch(() => null);
};

const seedBook = createOccasionBook<SeedCardFacts | null>({
  atRest: null,
  occasionNow: () => `${getActiveProfileId() ?? ''}:${getSessionState().placement?.seed ?? ''}`,
  load: loadSeed,
  sources: [subscribeSessionStore, watchGameEvents.profile],
});

export { seedBook };
