/* @layer shared-game @kind logic */
import { drawRange } from '../setting-pattern';
import { MOST_DRAWS, MOVE_STEP, WHOLE_SHARE } from './entrance-draw.constants';
import type { Rng } from '../../rng';
import type { SettingRange } from '../setting-pattern';
import type { EntranceDoor, EntranceGroups, MovedEntrance, SeedEntrances } from './entrances.type';

interface Draw {
  rng: Rng;
  groups: EntranceGroups;
  move: SettingRange;
  isGood?: (moved: SeedEntrances) => boolean;
}

const mixed = (rng: Rng, doors: readonly EntranceDoor[]): MovedEntrance[] => {
  const places = rng.shuffle(doors);
  return doors.flatMap(({ id }, at) => {
    const leadsTo = places[at]?.id;
    return leadsTo === undefined || leadsTo === id ? [] : [{ door: id, leadsTo }];
  });
};

const drawnEntrances = ({ rng, groups, move, isGood = () => true }: Draw): SeedEntrances => {
  const free = groups.flat();
  if (free.length === 0) return [];
  const count = Math.round((free.length * drawRange(rng, move, MOVE_STEP)) / WHOLE_SHARE);
  const taking = new Set(rng.shuffle(free).slice(0, count));
  const parts = groups.map((group) => group.filter((door) => taking.has(door)));
  for (let draw = 0; draw < MOST_DRAWS; draw += 1) {
    const moved = parts.flatMap((part) => mixed(rng, part));
    if (isGood(moved)) return moved;
  }
  return [];
};

export { drawnEntrances };
