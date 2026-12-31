/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { checksInSave } from '@rotp/navigation';
import { checkIdOfLocation, countedLocations, liveSaveCounters, offChecksOf } from '@rotp/randomizer';
import type { ItemKey, LocationKey, PhysicalPlan, Placement } from '@rotp/randomizer';

const sentByServer = ({ entries }: PhysicalPlan): Set<string> =>
  new Set(entries.filter(({ planClass }) => planClass === 'deliver').map(({ location }) => location));

const openedOwnItems = (mod: EmscriptenModule, placement: Placement, onlinePlan: PhysicalPlan | null): ItemKey[] => {
  const inSave = checksInSave();
  const counted = new Set(countedLocations(liveSaveCounters(mod), placement));
  const off = offChecksOf(placement);
  const sent = onlinePlan === null ? new Set<string>() : sentByServer(onlinePlan);
  return (Object.keys(placement.locations) as LocationKey[]).filter((location) => {
    if (off.has(location) || sent.has(location)) return false;
    const checkId = checkIdOfLocation(location);
    return counted.has(location) || (checkId !== undefined && inSave.has(checkId));
  }).flatMap((location) => placement.locations[location] ?? []);
};

export { openedOwnItems };
