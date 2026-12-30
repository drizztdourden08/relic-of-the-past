/* @layer shared-game @kind logic */
import { KEY_DROP_LOCATIONS } from '../../scope-tables';
import type { LocationKey } from '../../location-key';
import type { WorldDungeon } from '../../region.type';

const lockedDropCounts = (dungeon: WorldDungeon, lockedDrops: ReadonlySet<LocationKey>): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const [location, item] of KEY_DROP_LOCATIONS) {
    if (lockedDrops.has(location) && (item === dungeon.smallKey || item === dungeon.bigKey)) {
      counts.set(item, (counts.get(item) ?? 0) + 1);
    }
  }
  return counts;
};

export { lockedDropCounts };
