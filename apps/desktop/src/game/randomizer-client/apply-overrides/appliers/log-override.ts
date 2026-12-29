/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import type { PlanEntry } from '@rotp/randomizer';

const logOverride = (tag: string, entry: PlanEntry, what: string, targetLocalId: number): void => {
  logSeedSecret(`${tag} Overrode "${entry.location}": ${what} -> "${entry.item}" (0x${targetLocalId.toString(16)})`);
};

export { logOverride };
