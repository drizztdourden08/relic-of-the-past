/* @layer renderer-app @kind logic */
import { checkPlace } from '@rotp/game-core';
import type { DevCore, DevGameState } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { annotateScreen, readCompletedChecks } from '@rotp/navigation';
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from '@rotp/randomizer';
import { checkPlaces } from './check-places';
import { checkSale } from './check-sale';
import { chestSpot } from './chest-spot';
import { PLACED_CHECK_KINDS } from './ground-items.constants';
import { digSpot } from './dig-spot';
import type { LiveScreen } from './hand-play.type';
import { NO_SPOT } from './screen-checks.constants';
import type { CheckSpot, PlacedChecks } from './screen-checks.type';
import { placedSpot } from './placed-spot';
import { pondRungs } from './pond-rungs';
import { potSpot } from './pot-spot';
import { spotReport } from './spot-report';
import { spriteSpot } from './sprite-spot';

const apNameOf = (check: CheckRecord): string | null => {
  const apId = (AP_LOCATION_IDS as Readonly<Record<string, number | undefined>>)[check.id];
  return apId === undefined ? null : (AP_LOCATION_NAMES as Readonly<Record<number, string | undefined>>)[apId] ?? null;
};

const spotOf = (core: DevCore, check: CheckRecord, live: LiveScreen, placed: PlacedChecks): CheckSpot => {
  if (check.kind === 'chest') return chestSpot(check, live);
  const item = placed.find(({ checkId }) => checkId === check.id);
  return potSpot(core, check, live) ?? digSpot(core, check, live)
    ?? (item ? placedSpot(item, live) : spriteSpot(core, check, live) ?? NO_SPOT);
};

const screenChecks = (core: DevCore, live: LiveScreen, state: DevGameState): object[] => {
  const { screen } = live;
  const places = checkPlaces(state);
  const done = readCompletedChecks(core);
  const location = { isIndoors: screen.indoors, roomId: screen.screenIndex, owScreenIndex: screen.screenIndex };
  const placed = annotateScreen(state.screenId ?? '', location, screen.reachable).items;
  const rowOf = (check: CheckRecord, apName: string | null): object => {
    const { shop, pond } = checkSale(core, check);
    const opened = shop ? shop.item === null : rungs.opened.has(check.id) || (done?.has(check.id) ?? null);
    const spot = spotReport(spotOf(core, check, live, placed), live, opened === true);
    return {
      checkId: check.id,
      kind: check.kind,
      name: check.name,
      apName,
      opened,
      ...spot,
      position: shop?.position ?? spot.position,
      ...(shop ? { shop } : {}),
      ...(pond ? { pond } : {}),
    };
  };
  const here = all('check').filter((check) => {
    const place = checkPlace(check);
    return place !== undefined && places.has(place);
  });
  const rungs = pondRungs(core, here);
  const rows = here.flatMap((check) => {
    const place = checkPlace(check);
    const apName = apNameOf(check);
    if (place === undefined) return [];
    if (!PLACED_CHECK_KINDS.includes(check.kind) && apName === null) return [];
    const isAreaOnly = place.startsWith('overworld:') && place !== `overworld:${screen.screenIndex}`;
    const isShared = check.screenId === place && place !== state.screenId;
    return [{ ...rowOf(check, apName), somewhereInArea: isAreaOnly, ...(isShared ? { filedUnder: place } : {}) }];
  });
  return [...rows, ...rungs.rows];
};

export { screenChecks };
