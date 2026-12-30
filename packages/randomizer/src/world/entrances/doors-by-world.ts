/* @layer shared-game @kind logic */
import type { EntranceDoor, EntranceGroups } from './entrances.type';

const doorsByWorld = (free: readonly EntranceDoor[], isMixed: boolean): EntranceGroups =>
  (isMixed ? [free] : [free.filter(({ world }) => world === 'light'), free.filter(({ world }) => world === 'dark')]);

export { doorsByWorld };
