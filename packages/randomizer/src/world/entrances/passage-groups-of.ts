/* @layer shared-game @kind logic */
import { doorsByWorld } from './doors-by-world';
import { PASSAGE_DOORS } from './passage-doors.constants';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const passageGroupsOf = ({ passages, worlds, hold }: Pick<EntranceSetting, 'hold' | 'passages' | 'worlds'>): EntranceGroups =>
  (passages === 'original' ? [] : doorsByWorld(PASSAGE_DOORS.filter(({ id }) => !hold.includes(id)), worlds));

export { passageGroupsOf };
