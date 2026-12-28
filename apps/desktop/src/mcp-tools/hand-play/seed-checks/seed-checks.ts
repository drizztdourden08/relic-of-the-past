/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { getCurrentInventory, readCompletedChecks, trackerCheckRecords, trackerStatuses } from '@rotp/navigation';
import type { Placement } from '@rotp/randomizer';
import { firedLocations } from '@app/game/randomizer-client';
import { shopOffer } from '../shop-offer';
import { EVENT_KIND, NO_AREA, SHELF_KIND, STATE_OF } from './seed-checks.constants';
import type { SeedCheck, SeedCheckState, SeedShelf } from './seed-checks.type';
import { soldShelves } from './sold-shelves';

const shelfOf = (core: DevCore, check: CheckRecord, placement: Placement): SeedShelf | undefined => {
  const offer = check.kind === SHELF_KIND ? shopOffer(core, check, placement) : null;
  if (!offer) return undefined;
  const { sold, steps, item, price } = offer;
  return { sold, steps, item, price, bought: item === null };
};

const shelfState = ({ bought }: SeedShelf, state: SeedCheckState): SeedCheckState => {
  if (bought) return 'opened';
  return state === 'opened' ? 'open-now' : state;
};

const seedChecks = (core: DevCore, placement: Placement): SeedCheck[] | null => {
  const completed = readCompletedChecks(core);
  if (!completed) return null;
  const records = trackerCheckRecords(all('check'), placement).filter(({ kind }) => kind !== EVENT_KIND);
  const statuses = trackerStatuses({
    placement,
    checks: records,
    inventory: getCurrentInventory(),
    completed,
    fired: new Set([...firedLocations(), ...soldShelves(core)]),
  });
  const areas = new Map(all('region').map(({ id, name }) => [id, name] as const));
  return records.map((check) => {
    const { id, name, kind, regionId, screenId } = check;
    const shelf = shelfOf(core, check, placement);
    const state = STATE_OF[statuses.get(id) ?? 'blocked'];
    return {
      id,
      name,
      kind,
      area: areas.get(regionId ?? '') ?? NO_AREA,
      screenId: screenId ?? null,
      state: shelf ? shelfState(shelf, state) : state,
      ...(shelf ? { shelf } : {}),
    };
  });
};

export { seedChecks };
