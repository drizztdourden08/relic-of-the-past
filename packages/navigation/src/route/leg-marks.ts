/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { isDoorNeed, readDoorNeed } from './door-need';
import { BOMBABLE, NEED_PREFIX } from './route.constants';
import type { Possessions, RouteLeg } from './route.type';

const BOMBED_FLOOR = 'bombs';

const isHidden = (needs: readonly string[], { openDoors, done }: Possessions): boolean => needs.some((need) => {
  if (need === BOMBED_FLOOR) return true;
  if (isDoorNeed(need)) {
    const { key, kind } = readDoorNeed(need);
    return kind === BOMBABLE && !openDoors.has(key);
  }
  return need.startsWith(NEED_PREFIX.event) && !done.has(need.slice(NEED_PREFIX.event.length) as `check-${number}`);
});

interface LegMarks {
  free: number;
  hiddenAt: number | null;
}

const legMarks = ({ places, placeOf, need, needs }: AtlasGraph, leg: RouteLeg, has: Possessions): LegMarks => {
  const place = places[placeOf.get(leg.place) ?? -1];
  const asked = leg.cells.map((cell) => (needs[need[place?.nodes[cell] ?? -1] ?? 0] ?? '').split('+').filter((name) => name !== ''));
  const blocked = asked.findIndex((names) => names.length > 0);
  const hidden = asked.findIndex((names) => isHidden(names, has));
  const isExitHidden = isHidden(leg.exit?.way?.needs ?? [], has);
  return {
    free: blocked < 0 ? leg.cells.length : blocked,
    hiddenAt: hidden >= 0 ? hidden : isExitHidden ? leg.cells.length : null,
  };
};

export { legMarks };
export type { LegMarks };
