/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { TickGroup } from '../setting-pattern';
import type { EntranceDoor } from './entrances.type';

const tickGroupsOf = (doors: readonly EntranceDoor[]): readonly TickGroup[] => {
  const idsOf = (world: EntranceDoor['world']): string[] => doors.filter((door) => door.world === world).map(({ id }) => id);
  return [
    { id: 'light', of: idsOf('light'), label: (count) => msg('randomizer-world:block.entrances.group.light', { count }) },
    { id: 'dark', of: idsOf('dark'), label: (count) => msg('randomizer-world:block.entrances.group.dark', { count }) },
  ];
};

export { tickGroupsOf };
