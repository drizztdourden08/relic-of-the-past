/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { ENTRANCE_BLOCK } from './entrance-block.constants';
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import { entranceGroupsOf } from './entrance-groups-of';
import { MOVE_STEP, WHOLE_SHARE } from './entrance-draw.constants';
import type { Rng } from '../../rng';
import type { PartialOptionValues } from '../options.type';
import type { EntranceDoor, EntranceSetting, MovedEntrance, SeedEntrances } from './entrances.type';

const mixed = (rng: Rng, doors: readonly EntranceDoor[]): MovedEntrance[] => {
  const places = rng.shuffle(doors);
  return doors.flatMap(({ id }, at) => {
    const leadsTo = places[at]?.id;
    return leadsTo === undefined || leadsTo === id ? [] : [{ door: id, leadsTo }];
  });
};

const entrancesOfSeed = (seed: string, values: PartialOptionValues): SeedEntrances | undefined => {
  const setting = settingOfValues(ENTRANCE_BLOCK, values).common as EntranceSetting;
  if (setting.dungeons === 'original') return undefined;
  const rng = createRng(`${seed}:doors`);
  const groups = entranceGroupsOf(setting);
  const free = ENTRANCE_DOORS.filter((door) => groups.flat().includes(door));
  const count = Math.round((free.length * drawRange(rng, setting.move, MOVE_STEP)) / WHOLE_SHARE);
  const taking = new Set(rng.shuffle(free).slice(0, count));
  const moved = groups.flatMap((group) => mixed(rng, group.filter((door) => taking.has(door))));
  return moved.length === 0 ? undefined : moved;
};

export { entrancesOfSeed };
