/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckStatus } from '@rotp/game-data';
import { readCompletedChecks, trackerCheckRecords, trackerStatuses } from '@rotp/navigation';
import type { Placement } from '@rotp/randomizer';
import { EVENT_KIND, STATE_OF } from './seed-checks.constants';
import type { SeedCheck, SeedCheckState, SeedShelf } from './seed-checks.type';
import { seedHoldings } from './seed-holdings';
import { seedShelves } from './seed-shelves';
import { seedSteps } from './seed-steps';
import { stemOf } from './stem-of';

const shelfState = ({ bought, onSale }: SeedShelf, state: SeedCheckState): SeedCheckState => {
  if (bought) return 'opened';
  return onSale && state === 'opened' ? 'open-now' : state;
};

const stateAt = (status: CheckStatus = 'blocked', opens?: string): SeedCheckState =>
  (status === 'blocked' && opens !== undefined ? 'after-step' : STATE_OF[status]);

const openedBy = (state: SeedCheckState, opens = ''): Pick<SeedCheck, 'opens'> => (state === 'after-step' ? { opens } : {});

const seedChecks = (core: DevCore, placement: Placement): SeedCheck[] | null => {
  const completed = readCompletedChecks(core);
  if (!completed) return null;
  const records = trackerCheckRecords(all('check'), placement).filter(({ kind }) => kind !== EVENT_KIND);
  const statuses = trackerStatuses({
    ...seedHoldings(core, placement),
    checks: records,
    completed,
  });
  const areas: ReadonlyMap<string, string> = new Map(all('region').map(({ id, name }) => [id, name] as const));
  const regions = new Map(all('check').flatMap(({ id, name, regionId }) => [[id, regionId], [stemOf(name), regionId]] as const));
  const shelves = seedShelves(core, placement);
  const steps = seedSteps(core, placement, records);
  return records.map((check) => {
    const { id, name, kind, regionId, screenId } = check;
    const shelf = shelves.get(id);
    const region = regionId ?? regions.get(shelf?.shelfCheck ?? stemOf(name));
    const opens = steps.get(id);
    const state = stateAt(statuses.get(id), opens);
    return {
      id,
      name,
      kind,
      area: areas.get(region ?? '') ?? stemOf(name),
      screenId: screenId ?? null,
      state: shelf ? shelfState(shelf, state) : state,
      ...openedBy(state, opens),
      ...(shelf ? { shelf } : {}),
    };
  });
};

export { seedChecks };
