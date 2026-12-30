/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { settingOfValues } from '../setting-pattern';
import { startOfGame } from '../start-of-game/start-of-game';
import { isUniversalKeys } from '../universal-keys/is-universal-keys';
import { caveGroupsOf } from './cave-groups-of';
import { drawnEntrances } from './drawn-entrances';
import { dungeonGroupsOf } from './dungeon-groups-of';
import { ENTRANCE_BLOCK } from './entrance-block.constants';
import { keepsTheStory } from './keeps-the-story';
import { reachesEveryDoor } from './reaches-every-door';
import { shopGroupsOf } from './shop-groups-of';
import type { PartialOptionValues } from '../options.type';
import type { SeedEntrances } from './entrances.type';

const entrancesOfSeed = (seed: string, values: PartialOptionValues): SeedEntrances | undefined => {
  const setting = settingOfValues(ENTRANCE_BLOCK, values).common;
  const { move } = setting;
  const { openStart } = startOfGame(values);
  const moved = [
    ...drawnEntrances({
      rng: createRng(`${seed}:doors`), move, groups: dungeonGroupsOf(setting, openStart),
      isGood: (drawn) => keepsTheStory(drawn) && reachesEveryDoor(drawn),
    }),
    ...drawnEntrances({ rng: createRng(`${seed}:caves`), move, groups: caveGroupsOf(setting) }),
    ...drawnEntrances({ rng: createRng(`${seed}:shops`), move, groups: shopGroupsOf(setting, !openStart && isUniversalKeys(values)) }),
  ];
  return moved.length === 0 ? undefined : moved;
};

export { entrancesOfSeed };
