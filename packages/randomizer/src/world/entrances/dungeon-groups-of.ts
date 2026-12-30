/* @layer shared-game @kind logic */
import { doorsByWorld } from './doors-by-world';
import { DUNGEON_DOORS } from './dungeon-doors.constants';
import { DOORS_OF_THE_RESCUE } from './entrance-story.constants';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const dungeonGroupsOf = ({ dungeons, worlds, never }: Pick<EntranceSetting, 'dungeons' | 'never' | 'worlds'>, isOpenStart = true): EntranceGroups => {
  if (dungeons === 'original') return [];
  return doorsByWorld(DUNGEON_DOORS.filter(({ id }) => !never.includes(id) && (isOpenStart || !DOORS_OF_THE_RESCUE.has(id))), worlds);
};

export { dungeonGroupsOf };
