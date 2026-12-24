/* @layer renderer-app @kind logic */
import { checkPlace } from '@rotp/game-core';
import type { DevCore, DevGameState, Point } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { annotateScreen, readCompletedChecks } from '@rotp/navigation';
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from '@rotp/randomizer';
import { checkSale } from './check-sale';
import { floorSpot } from './floor-spot';
import { PLACED_CHECK_KINDS } from './ground-items.constants';
import type { LiveScreen } from './hand-play.type';
import { NO_SPOT } from './screen-checks.constants';
import type { CheckSpot, PlacedItem } from './screen-checks.type';

const apNameOf = (check: CheckRecord): string | null => {
  const apId = (AP_LOCATION_IDS as Readonly<Record<string, number | undefined>>)[check.id];
  return apId === undefined ? null : (AP_LOCATION_NAMES as Readonly<Record<number, string | undefined>>)[apId] ?? null;
};

const placesOf = ({ screenId, gameId, area }: DevGameState): ReadonlySet<string> => {
  const own = gameId.kind === 'room' ? `room:${gameId.room}` : `overworld:${gameId.screen}`;
  return new Set([own, ...(screenId === null ? [] : [screenId]), ...(area === null ? [] : [`overworld:${area}`])]);
};

const placementOf = (item: PlacedItem | undefined, origin: Point): CheckSpot => {
  if (!item) return NO_SPOT;
  const spot = floorSpot(origin, item.tile);
  return { ...spot, reachable: spot.floor === 'upper' ? item.unreachable !== true : null };
};

const screenChecks = (core: DevCore, { screen }: LiveScreen, state: DevGameState): object[] => {
  const places = placesOf(state);
  const done = readCompletedChecks(core);
  const location = { isIndoors: screen.indoors, roomId: screen.screenIndex, owScreenIndex: screen.screenIndex };
  const placed = annotateScreen(state.screenId ?? '', location, screen.reachable).items;
  const rowOf = (check: CheckRecord, apName: string | null): object => {
    const { shop, pond } = checkSale(core, check);
    const spot = placementOf(placed.find(({ checkId }) => checkId === check.id), screen.origin);
    return {
      checkId: check.id,
      kind: check.kind,
      name: check.name,
      apName,
      opened: shop ? shop.item === null : done?.has(check.id) ?? null,
      ...spot,
      position: shop?.position ?? spot.position,
      ...(shop ? { shop } : {}),
      ...(pond ? { pond } : {}),
    };
  };
  return all('check').flatMap((check) => {
    const place = checkPlace(check);
    const apName = apNameOf(check);
    if (place === undefined || !places.has(place)) return [];
    if (!PLACED_CHECK_KINDS.includes(check.kind) && apName === null) return [];
    const isAreaOnly = place.startsWith('overworld:') && place !== `overworld:${screen.screenIndex}`;
    return [{ ...rowOf(check, apName), somewhereInArea: isAreaOnly }];
  });
};

export { screenChecks };
