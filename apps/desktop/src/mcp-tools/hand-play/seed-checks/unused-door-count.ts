/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { readCompletedChecks } from '@rotp/navigation';
import { unusedDoorsInReach } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { seedHoldings } from './seed-holdings';

const unusedDoorCount = (core: DevCore, seed: Placement): number => {
  const completedChecks = readCompletedChecks(core);
  if (!completedChecks) return 0;
  const { placement, fired, inventory, hearts, bottles, gifts } = seedHoldings(core, seed);
  return unusedDoorsInReach({ placement, completedChecks, firedLocationKeys: fired, heldItemIds: inventory, hearts, bottles, gifts }).length;
};

export { unusedDoorCount };
