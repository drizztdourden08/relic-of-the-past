/* @layer renderer-app @kind logic */
import { readLandings } from '@rotp/game-core';
import { NOT_OFFERED } from './fly.constants';
import type { FlyRun } from './fly.type';

const placeNotOffered = ({ core, landing, world }: FlyRun): string | null => {
  const landings = readLandings(core);
  return landings === null || landings[world].includes(landing) ? null : NOT_OFFERED;
};

export { placeNotOffered };
