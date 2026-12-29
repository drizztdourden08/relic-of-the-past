/* @layer renderer-lib @kind logic */
import { MAP_FLOOR_ROOMS, MAP_SCREEN_CELLS, mapRoomView } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import type { MapBox } from '@app/compounds/HudMap';
import { drawnBox } from './drawn-box';
import { roomCorner } from './room-corner';
import type { FloorPlan, FloorRoom } from './map-page.type';
import type { MapFacts } from './map-view.type';

const SIDE = MAP_FLOOR_ROOMS * MAP_SCREEN_CELLS;

const WHOLE_FLOOR: MapBox = { x: 0, y: 0, w: SIDE, h: SIDE };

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
  return { map, facts, floor, rooms, box: WHOLE_FLOOR };
};

export { floorPlan };
