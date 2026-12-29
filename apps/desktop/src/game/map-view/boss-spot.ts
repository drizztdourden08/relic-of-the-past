/* @layer renderer-lib @kind logic */
import type { DungeonMap } from '@rotp/game-data';
import { drawnBox } from './drawn-box';
import { BOSS_BEATEN } from './map-view.constants';
import { roomCorner } from './room-corner';
import type { BossSpot, MapFacts } from './map-view.type';

const bossSpot = (map: DungeonMap, { save, itemsOf }: MapFacts): BossSpot | null => {
  const { bossRoom } = map;
  const room = bossRoom === null ? undefined : map.rooms[bossRoom];
  if (bossRoom === null || !room || !itemsOf(map.palaceIndex).compass || (save.roomWord(bossRoom) & BOSS_BEATEN) !== 0) return null;
  const corner = roomCorner({ kind: 'dungeon', map }, bossRoom);
  const box = drawnBox(room.rows, corner);
  return box && { floor: room.floor, corner, x: box.x + box.w / 2, y: box.y + box.h / 2 };
};

export { bossSpot };
