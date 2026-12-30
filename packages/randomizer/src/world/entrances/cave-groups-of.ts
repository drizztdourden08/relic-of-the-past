/* @layer shared-game @kind logic */
import { CAVE_DOORS } from './cave-doors.constants';
import { doorsByWorld } from './doors-by-world';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const caveGroupsOf = ({ caves, worlds, stay }: Pick<EntranceSetting, 'caves' | 'stay' | 'worlds'>): EntranceGroups =>
  (caves === 'original' ? [] : doorsByWorld(CAVE_DOORS.filter(({ id }) => !stay.includes(id)), worlds));

export { caveGroupsOf };
