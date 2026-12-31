/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import type { CheckId, CheckRecord } from '@rotp/game-data';
import { readCompletedChecks } from '@rotp/navigation';
import { stepsTowardChecks } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { seedHoldings } from './seed-holdings';

const seedSteps = (core: DevCore, seed: Placement, checks: readonly CheckRecord[]): ReadonlyMap<CheckId, string> => {
  const completedChecks = readCompletedChecks(core);
  if (!completedChecks) return new Map();
  const { placement, fired, inventory, hearts, bottles, gifts } = seedHoldings(core, seed);
  const steps = stepsTowardChecks({ placement, checks, completedChecks, firedLocationKeys: fired, heldItemIds: inventory, hearts, bottles, gifts });
  return new Map([...steps].map(([id, found]) => [id, found.map((step) => getCheck(step).name).join(' or ')]));
};

export { seedSteps };
