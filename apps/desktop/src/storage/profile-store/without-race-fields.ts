/* @layer renderer-lib @kind logic */
import { racePacks } from '@app/game/race/race-packs';
import type { ProfilePatch } from '@drizztdourden08/brock-core';

const withoutRaceFields = (patch: ProfilePatch, race: Profile['race']): ProfilePatch => {
  if (race === undefined) return patch;
  const locked = racePacks.locked(race);
  return Object.fromEntries(Object.entries(patch).filter(([key]) => !(key in locked) && key !== 'randomizer'));
};

export { withoutRaceFields };
