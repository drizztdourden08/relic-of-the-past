/* @layer renderer-app @kind logic */
import { readLandings, readNinthLanding } from '@rotp/game-core';
import { NINTH, NINTH_SHUT, NOT_OFFERED } from './fly.constants';
import type { FlyRun } from './fly.type';

const placeNotOffered = ({ core, landing, world }: FlyRun): string | null => {
  if (landing === NINTH) return readNinthLanding(core) ? null : NINTH_SHUT;
  const landings = readLandings(core);
  return landings === null || landings[world].includes(landing) ? null : NOT_OFFERED;
};

export { placeNotOffered };
