/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { liveHoldings } from '@rotp/navigation';
import { countedLocations, liveSaveCounters } from '@rotp/randomizer';
import type { LocationKey, Placement } from '@rotp/randomizer';
import { placementAsKnown } from '@app/game/moved-entrances';
import { firedLocations } from '@app/game/randomizer-client';

const seedHoldings = (core: DevCore, placement: Placement) => ({
  placement: placementAsKnown(placement),
  fired: new Set<LocationKey>([...firedLocations(), ...countedLocations(liveSaveCounters(core), placement)]),
  ...liveHoldings(),
});

export { seedHoldings };
