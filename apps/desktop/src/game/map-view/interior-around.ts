/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { InteriorMaps } from '@rotp/game-data';
import { onePerDoor } from './one-per-door';
import { roomCorner } from './room-corner';
import { roomDoorways } from './room-doorways';
import { roomMarks } from './room-marks';
import { NO_PALACE } from './map-view.constants';
import type { MapAround, MapScene } from './map-view.type';

const roomsBeside = (map: InteriorMaps, room: number): number[] => {
  const beside = (map.rooms[room]?.doors ?? []).flatMap(({ to, warp }) => (to === null || warp || !map.rooms[to] ? [] : [to]));
  return [...new Set([room, ...beside])];
};

const interiorAround = (map: InteriorMaps, room: number, { facts, signs }: MapScene): MapAround => {
  const items = facts.itemsOf(NO_PALACE);
  const views = roomsBeside(map, room).flatMap((id) => {
    const entry = map.rooms[id];
    return entry
      ? [{ id, view: mapRoomView(id, entry, items, facts.save), corner: roomCorner({ kind: 'interior', map }, id) }]
      : [];
  });
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `interior:${id}`, ...corner, rows: view.rows })),
    marks: signs.has('chests') ? views.flatMap(({ view, corner }) => roomMarks(view, corner)) : [],
    doors: onePerDoor(views.flatMap(({ id, view, corner }) => roomDoorways(view, facts.save.roomWord(id), corner, signs))),
  };
};

export { interiorAround };
