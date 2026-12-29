/* @layer bridge-wasm @kind logic */
import { placementCheckRecords, eventCheckRecords } from '@rotp/randomizer';
import { checksOfRun } from './checks-of-run';
import { normalPlacement } from './normal-placement-ref';
import type { CheckRecord } from '@rotp/game-data';
import type { Placement } from '@rotp/randomizer';

const trackerCheckRecords = (
  checkRecords: readonly CheckRecord[], placement: Placement | null, hasPalace = false,
): CheckRecord[] => {
  if (placement === null) return checksOfRun(checkRecords, normalPlacement(hasPalace));
  return [...placementCheckRecords(checkRecords, placement), ...eventCheckRecords(checkRecords)];
};

export { trackerCheckRecords };
