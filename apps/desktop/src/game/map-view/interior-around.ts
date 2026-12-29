/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { InteriorMaps } from '@rotp/game-data';
import { roomCorner } from './room-corner';
import { roomsAround } from './rooms-around';
import { NO_PALACE } from './map-view.constants';
import type { MapAround, MapScene } from './map-view.type';

const roomsBeside = (map: InteriorMaps, room: number): number[] => {
  const beside = (map.rooms[room]?.doors ?? []).flatMap(({ to, warp }) => (to === null || warp || !map.rooms[to] ? [] : [to]));
  return [...new Set([room, ...beside])];
};

const interiorAround = (map: InteriorMaps, room: number, scene: MapScene): MapAround => {
  const { facts } = scene;
  const items = facts.itemsOf(NO_PALACE);
  const views = roomsBeside(map, room).flatMap((id) => {
    const entry = map.rooms[id];
    return entry
      ? [{ id, view: mapRoomView(id, entry, items, facts.save), corner: roomCorner({ kind: 'interior', map }, id) }]
      : [];
  });
  return roomsAround('interior', views, scene);
};

export { interiorAround };
