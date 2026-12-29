/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import { roomCorner } from './room-corner';
import { roomsAround } from './rooms-around';
import type { MapAround, MapScene } from './map-view.type';

const dungeonAround = (map: DungeonMap, room: number, scene: MapScene): MapAround => {
  const { facts } = scene;
  const floor = map.rooms[room]?.floor;
  const items = facts.itemsOf(map.palaceIndex);
  const views = Object.entries(map.rooms).filter(([, entry]) => entry.floor === floor).map(([id, entry]) => ({
    id: Number(id), view: mapRoomView(Number(id), entry, items, facts.save), corner: roomCorner({ kind: 'dungeon', map }, Number(id)),
  }));
  return roomsAround(map.key, views, scene);
};

export { dungeonAround };
