/* @layer shared-game-data @kind logic */
import { DUNGEON_MAP_KEYS, FOUR_SWORD_FIRST_ROOM } from './maps.constants';
import type { DungeonMapKey } from './maps.type';

const dungeonMapKeyOf = (room: number, palaceIndex: number): DungeonMapKey | null =>
  (room >= FOUR_SWORD_FIRST_ROOM ? 'four-sword' : DUNGEON_MAP_KEYS.slice(0, -1)[palaceIndex >> 1] ?? null);

export { dungeonMapKeyOf };
