/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { pondRungOf } from '../../world/display-names/location-display-name';
import type { LocationKey } from '../../world/location-key';
import { pondInstanceOf } from '../../world/pond/pond-instances';

const pondFactsOf = (location: LocationKey): Partial<Pick<CheckRecord, 'pond' | 'regionId' | 'screenId'>> => {
  const found = pondRungOf(location);
  if (found === undefined) return {};
  const [first] = pondInstanceOf(found.pondId).slots;
  const { regionId, screenId } = getCheck(first.key);
  return { pond: { pondId: found.pondId, rung: Number(found.rung) }, regionId, screenId };
};

export { pondFactsOf };
