/* @layer renderer-lib @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { normalPlacement } from '@rotp/navigation';
import { checkLocationsOf, completedLocationKeys, locationKeyOfCheck } from '@rotp/randomizer';
import type { TrackerSlice } from '@rotp/stream-views';
import { activeRace } from '@app/game/race/active-race';
import { firedLocations, getSessionState } from '@app/game/randomizer-client';
import { getCompletedChecks, getCurrentInventory } from '@app/game/tracker';
import { rotpKindOf } from '@app/randomizer/rotp-randomizer/rotp-tracker/rotp-tracker-kind-of';
import { inGameLanguage } from '@app/shell/game-locale';
import { KEPT_ROWS } from '../stream-feed.constants';
import { checkCardNow } from './check-card-now';
import { shownRun } from './shown-run';
import { takenInOrder } from './taken-in-order';
import { trackerAreas } from './tracker-areas';

const isOpen = (widget: string): boolean => activeRace()?.widgets.includes(widget) !== false;

const readStreamTracker = (): TrackerSlice => {
  const locations = checkLocationsOf(getSessionState().placement ?? normalPlacement());
  const checks = [...getCompletedChecks()].filter((id) => rotpKindOf(id) === 'item');
  const byId = new Map<string, CheckId>(checks.map((id) => [id, id]));
  const listed = new Set(locations);
  const inOrder = takenInOrder(new Set(checks)).filter((id) => listed.has(locationKeyOfCheck(id)));
  const fired = [...completedLocationKeys([], firedLocations())];
  const taken = [...fired, ...inOrder.map((id) => locationKeyOfCheck(id))];
  const areas = inGameLanguage(() => trackerAreas(locations, taken));
  const run = shownRun();
  return {
    items: isOpen('inventory') ? [...getCurrentInventory()] : [],
    taken: areas.reduce((sum, area) => sum + area.taken, 0),
    total: locations.length,
    areas: isOpen('checks') ? areas : [],
    cards: run.hidesPlaces === true ? [] : inOrder.slice(-KEPT_ROWS).flatMap((id) => {
      const known = byId.get(id);
      return known === undefined ? [] : [checkCardNow(getCheck(known), run)];
    }),
  };
};

export { readStreamTracker };
