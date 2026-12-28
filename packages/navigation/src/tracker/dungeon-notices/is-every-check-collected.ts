/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord, DungeonId } from '@rotp/game-data';
import { KEY_DROP_LOCATIONS, locationKeyOfCheck } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import type { DungeonNoticeSource } from './dungeon-notices.type';

const isCheckOf = ({ locations, stats }: Placement, { id }: CheckRecord): boolean => {
  const location = locationKeyOfCheck(id);
  return locations[location] !== undefined && (stats.keyDropShuffle || !KEY_DROP_LOCATIONS.has(location));
};

const isEveryCheckCollected = (dungeonId: DungeonId, { layout, completed }: DungeonNoticeSource): boolean => {
  if (layout === null) return false;
  const members = all('check').filter((check) =>
    check.dungeonId === dungeonId && check.kind !== 'event' && isCheckOf(layout, check));
  return members.length > 0 && members.every(({ id }) => completed.has(id));
};

export { isEveryCheckCollected };
