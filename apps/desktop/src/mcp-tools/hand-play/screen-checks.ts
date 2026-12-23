/* @layer renderer-app @kind logic */
import type { DevCore, DevGameState } from '@rotp/game-core';
import { all, screenIdForGameId } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { annotateScreen, overworldScreenOf, readCompletedChecks, tilePixel } from '@rotp/navigation';
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from '@rotp/randomizer';
import { PLACED_CHECK_KINDS } from './ground-items.constants';
import { DARK_WORLD_BIT } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';

const apNameOf = (check: CheckRecord): string | null => {
  const apId = (AP_LOCATION_IDS as Readonly<Record<string, number | undefined>>)[check.id];
  return apId === undefined ? null : (AP_LOCATION_NAMES as Readonly<Record<number, string | undefined>>)[apId] ?? null;
};

const screenIdsOf = (state: DevGameState): ReadonlySet<string> => {
  const cell = overworldScreenOf(state.position.world) | (state.darkWorld ? DARK_WORLD_BIT : 0);
  const cellId = state.indoors ? null : screenIdForGameId({ kind: 'overworld', screen: cell });
  return new Set([state.screenId, cellId].filter((id): id is string => id !== null));
};

const screenChecks = (core: DevCore, live: LiveScreen, state: DevGameState): object[] => {
  const { screen } = live;
  const ids = screenIdsOf(state);
  const done = readCompletedChecks(core);
  const location = { isIndoors: screen.indoors, roomId: screen.screenIndex, owScreenIndex: screen.screenIndex };
  const placed = annotateScreen(state.screenId ?? '', location, screen.reachable).items;
  return all('check')
    .filter((check) => check.screenId !== undefined && ids.has(check.screenId) && PLACED_CHECK_KINDS.includes(check.kind))
    .map((check) => {
      const spot = placed.find((item) => item.checkId === check.id);
      return {
        checkId: check.id,
        kind: check.kind,
        name: check.name,
        apName: apNameOf(check),
        opened: done === null ? null : done.has(check.id),
        tile: spot?.tile ?? null,
        position: spot ? tilePixel(screen.origin, spot.tile) : null,
        reachable: spot ? spot.unreachable !== true : null,
      };
    });
};

export { screenChecks };
