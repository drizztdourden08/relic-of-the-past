/* @layer bridge-wasm @kind logic */
import { PALACE_LOCATIONS, locationKeyOfCheck } from '@rotp/randomizer';
import type { CheckRecord } from '@rotp/game-data';
import type { Placement } from '@rotp/randomizer';

const checksOfRun = (checkRecords: readonly CheckRecord[], layout: Placement): CheckRecord[] =>
  checkRecords.filter(({ id }) => {
    const key = locationKeyOfCheck(id);
    return !PALACE_LOCATIONS.has(key) || layout.locations[key] !== undefined;
  });

export { checksOfRun };
