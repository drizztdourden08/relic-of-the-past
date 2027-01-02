/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { RIDDLE_REGION, riddleOfLocation } from '../../world/gba';
import type { LocationKey } from '../../world/location-key';
import { MINIGAME_PLACE_BY_LOCATION } from '../../world/minigames/places';

const minigameFactsOf = (location: LocationKey): Partial<Pick<CheckRecord, 'minigame' | 'regionId'>> => {
  if (riddleOfLocation(location) !== undefined) return { regionId: RIDDLE_REGION };
  const game = MINIGAME_PLACE_BY_LOCATION.get(location)?.game;
  return game === undefined ? {} : { minigame: game.id, regionId: game.region };
};

export { minigameFactsOf };
