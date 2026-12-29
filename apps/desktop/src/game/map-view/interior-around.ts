/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { ChestView, InteriorMaps, MapItems, MapRoomView } from '@rotp/game-data';
import type { MapMark, MapPiece } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
import { roomCorner } from './room-corner';
import { roomMarks } from './room-marks';
import type { MapScene } from './map-view.type';

const HALF = 32;

const NO_ITEMS: MapItems = { map: false, compass: true, bigKey: false };

const isKnown = ({ quarters }: MapRoomView, { chest: { at: [x, y] } }: ChestView): boolean => (
  quarters[(y >= HALF ? 2 : 0) + (x >= HALF ? 1 : 0)] === 'full'
);

const roomsBeside = (map: InteriorMaps, room: number): number[] => {
  const beside = (map.rooms[room]?.doors ?? []).flatMap(({ to, warp }) => (to === null || warp || !map.rooms[to] ? [] : [to]));
  return [...new Set([room, ...beside])];
};

const interiorAround = (map: InteriorMaps, room: number, { facts, signs }: MapScene): { pieces: MapPiece[]; marks: MapMark[] } => {
  const views = roomsBeside(map, room).flatMap((id) => {
    const entry = map.rooms[id];
    if (!entry) return [];
    const view = mapRoomView(id, entry, NO_ITEMS, facts.save);
    const chests = view.chests.filter((chest) => isKnown(view, chest));
    return [{ id, view: { ...view, chests }, corner: roomCorner({ kind: 'interior', map }, id) }];
  });
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `interior:${id}`, ...corner, rows: view.rows })),
    marks: onePerSpot(views.flatMap(({ view, corner }) => roomMarks(view, corner, signs))),
  };
};

export { interiorAround };
