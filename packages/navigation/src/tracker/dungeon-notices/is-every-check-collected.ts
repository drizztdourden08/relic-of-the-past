/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord, DungeonId } from '@rotp/game-data';
import { locationKeyOfCheck, offChecksOf } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import type { DungeonNoticeSource } from './dungeon-notices.type';

const isCheckOf = (layout: Placement, { id }: CheckRecord): boolean => {
  const location = locationKeyOfCheck(id);
  return layout.locations[location] !== undefined && !offChecksOf(layout).has(location);
};

const isEveryCheckCollected = (dungeonId: DungeonId, { layout, completed }: DungeonNoticeSource): boolean => {
  if (layout === null) return false;
  const members = all('check').filter((check) =>
    check.dungeonId === dungeonId && check.kind !== 'event' && isCheckOf(layout, check));
  return members.length > 0 && members.every(({ id }) => completed.has(id));
};

export { isEveryCheckCollected };
