/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import { bossSpot } from './boss-spot';
import { drawnBox } from './drawn-box';
import { roomCorner } from './room-corner';
import { usedCells } from './used-cells';
import type { FloorPlan, FloorRoom } from './map-page.type';
import type { MapFacts } from './map-view.type';

const floorPlan = (map: DungeonMap, floor: number, facts: MapFacts): FloorPlan => {
  const items = facts.itemsOf(map.palaceIndex);
  const rooms = Object.entries(map.rooms).flatMap(([key, room]): FloorRoom[] => {
    if (room.floor !== floor) return [];
    const id = Number(key);
    const view = mapRoomView(id, room, items, facts.save);
    const corner = roomCorner({ kind: 'dungeon', map }, id);
    const box = drawnBox(view.rows, corner);
    return box ? [{ id, room, view, corner, box }] : [];
  });
  const boss = bossSpot(map, facts);
  const corners = rooms.map(({ corner }) => corner);
  return { map, facts, floor, rooms, boss, box: usedCells(boss?.floor === floor ? [...corners, boss.corner] : corners) };
};

export { floorPlan };
