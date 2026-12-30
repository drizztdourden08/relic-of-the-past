/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { startOfGame } from '../start-of-game/start-of-game';
import { ENTRANCE_BLOCK } from './entrance-block.constants';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import { entranceGroupsOf } from './entrance-groups-of';
import { MOST_DRAWS, MOVE_STEP, WHOLE_SHARE } from './entrance-draw.constants';
import { keepsTheStory } from './keeps-the-story';
import { reachesEveryDoor } from './reaches-every-door';
import type { Rng } from '../../rng';
import type { PartialOptionValues } from '../options.type';
import type { EntranceDoor, MovedEntrance, SeedEntrances } from './entrances.type';

const mixed = (rng: Rng, doors: readonly EntranceDoor[]): MovedEntrance[] => {
  const places = rng.shuffle(doors);
  return doors.flatMap(({ id }, at) => {
    const leadsTo = places[at]?.id;
    return leadsTo === undefined || leadsTo === id ? [] : [{ door: id, leadsTo }];
  });
};

const entrancesOfSeed = (seed: string, values: PartialOptionValues): SeedEntrances | undefined => {
  const setting = settingOfValues(ENTRANCE_BLOCK, values).common;
  if (setting.dungeons === 'original') return undefined;
  const rng = createRng(`${seed}:doors`);
  const groups = entranceGroupsOf(setting, startOfGame(values).openStart);
  const free = ENTRANCE_DOORS.filter((door) => groups.flat().includes(door));
  const count = Math.round((free.length * drawRange(rng, setting.move, MOVE_STEP)) / WHOLE_SHARE);
  const taking = new Set(rng.shuffle(free).slice(0, count));
  const parts = groups.map((group) => group.filter((door) => taking.has(door)));
  for (let draw = 0; draw < MOST_DRAWS; draw += 1) {
    const moved = parts.flatMap((part) => mixed(rng, part));
    if (keepsTheStory(moved) && reachesEveryDoor(moved)) return moved.length === 0 ? undefined : moved;
  }
  return undefined;
};

export { entrancesOfSeed };
