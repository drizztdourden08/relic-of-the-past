/* @layer shared-game @kind logic */
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import { DOORS_OF_THE_RESCUE } from './entrance-story.constants';
import type { EntranceDoor, EntranceSetting } from './entrances.type';

const entranceGroupsOf = ({ worlds, never }: Pick<EntranceSetting, 'never' | 'worlds'>, isOpenStart = true): readonly (readonly EntranceDoor[])[] => {
  const free = ENTRANCE_DOORS.filter(({ id }) => !never.includes(id) && (isOpenStart || !DOORS_OF_THE_RESCUE.has(id)));
  return worlds ? [free] : [free.filter(({ world }) => world === 'light'), free.filter(({ world }) => world === 'dark')];
};

export { entranceGroupsOf };
