/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { InteriorMaps } from '@rotp/game-data';
import type { MapMark, MapPiece } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
import { roomCorner } from './room-corner';
import { roomMarks } from './room-marks';
import type { MapScene } from './map-view.type';

const NO_PALACE = 0xff;

const roomsBeside = (map: InteriorMaps, room: number): number[] => {
  const beside = (map.rooms[room]?.doors ?? []).flatMap(({ to, warp }) => (to === null || warp || !map.rooms[to] ? [] : [to]));
  return [...new Set([room, ...beside])];
};

const interiorAround = (map: InteriorMaps, room: number, { facts, signs }: MapScene): { pieces: MapPiece[]; marks: MapMark[] } => {
  const items = facts.itemsOf(NO_PALACE);
  const views = roomsBeside(map, room).flatMap((id) => {
    const entry = map.rooms[id];
    return entry
      ? [{ id, view: mapRoomView(id, entry, items, facts.save), corner: roomCorner({ kind: 'interior', map }, id) }]
      : [];
  });
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `interior:${id}`, ...corner, rows: view.rows })),
    marks: onePerSpot(views.flatMap(({ view, corner }) => roomMarks(view, corner, signs))),
  };
};

export { interiorAround };
