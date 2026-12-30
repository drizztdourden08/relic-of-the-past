/* @layer shared-game @kind logic */
import { ENTRANCE_DOORS } from './entrance-doors.constants';
import type { EntranceDoor, EntranceSetting } from './entrances.type';

const entranceGroupsOf = ({ worlds, never }: Pick<EntranceSetting, 'never' | 'worlds'>): readonly (readonly EntranceDoor[])[] => {
  const free = ENTRANCE_DOORS.filter(({ id }) => !never.includes(id));
  return worlds ? [free] : [free.filter(({ world }) => world === 'light'), free.filter(({ world }) => world === 'dark')];
};

export { entranceGroupsOf };
