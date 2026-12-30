/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import { getCurrentInventory, getHeldHearts, readCompletedChecks, trackerCheckRecords, trackerStatuses } from '@rotp/navigation';
import { countedLocations, liveSaveCounters } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { placementAsKnown } from '@app/game/moved-entrances';
import { firedLocations } from '@app/game/randomizer-client';
import { EVENT_KIND, STATE_OF } from './seed-checks.constants';
import type { SeedCheck, SeedCheckState, SeedShelf } from './seed-checks.type';
import { seedShelves } from './seed-shelves';
import { stemOf } from './stem-of';

const shelfState = ({ bought, onSale }: SeedShelf, state: SeedCheckState): SeedCheckState => {
  if (bought) return 'opened';
  return onSale && state === 'opened' ? 'open-now' : state;
};

const seedChecks = (core: DevCore, placement: Placement): SeedCheck[] | null => {
  const completed = readCompletedChecks(core);
  if (!completed) return null;
  const records = trackerCheckRecords(all('check'), placement).filter(({ kind }) => kind !== EVENT_KIND);
  const statuses = trackerStatuses({
    placement: placementAsKnown(placement),
    checks: records,
    inventory: getCurrentInventory(),
    hearts: getHeldHearts(),
    completed,
    fired: new Set([...firedLocations(), ...countedLocations(liveSaveCounters(core), placement)]),
  });
  const areas: ReadonlyMap<string, string> = new Map(all('region').map(({ id, name }) => [id, name] as const));
  const regions = new Map(all('check').flatMap(({ id, name, regionId }) => [[id, regionId], [stemOf(name), regionId]] as const));
  const shelves = seedShelves(core, placement);
  return records.map((check) => {
    const { id, name, kind, regionId, screenId } = check;
    const shelf = shelves.get(id);
    const region = regionId ?? regions.get(shelf?.shelfCheck ?? stemOf(name));
    const state = STATE_OF[statuses.get(id) ?? 'blocked'];
    return {
      id,
      name,
      kind,
      area: areas.get(region ?? '') ?? stemOf(name),
      screenId: screenId ?? null,
      state: shelf ? shelfState(shelf, state) : state,
      ...(shelf ? { shelf } : {}),
    };
  });
};

export { seedChecks };
