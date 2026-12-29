/* @layer bridge-wasm @kind logic */
import { pollRoomFlags } from '../tracker';
import { addCollectedChecks } from '@rotp/navigation';
import { suppressLocationReport } from './location-poller';
import { noteRoomChecked } from './room-record';
import { checkIdOfLocation, markLocationCollected } from '@rotp/randomizer';
import type { CheckId } from '@rotp/game-data';
import type { LocationKey } from '@rotp/randomizer';

const markCollected = (keys: readonly LocationKey[]): void => {
  const checkIds: CheckId[] = [];
  for (const key of keys) {
    suppressLocationReport(key);
    const checkId = checkIdOfLocation(key);
    if (checkId === undefined) markLocationCollected(key);
    else checkIds.push(checkId);
  }
  noteRoomChecked(keys);
  if (addCollectedChecks(checkIds)) pollRoomFlags(true);
};

export { markCollected };
