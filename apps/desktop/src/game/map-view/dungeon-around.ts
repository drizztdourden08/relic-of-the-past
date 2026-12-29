/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import type { MapMark, MapPiece } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
import { roomCorner } from './room-corner';
import { roomMarks } from './room-marks';
import type { MapScene } from './map-view.type';

const dungeonAround = (map: DungeonMap, room: number, { facts, signs }: MapScene): { pieces: MapPiece[]; marks: MapMark[] } => {
  const floor = map.rooms[room]?.floor;
  const items = facts.itemsOf(map.palaceIndex);
  const views = Object.entries(map.rooms).filter(([, entry]) => entry.floor === floor).map(([id, entry]) => ({
    id: Number(id), view: mapRoomView(Number(id), entry, items, facts.save), corner: roomCorner({ kind: 'dungeon', map }, Number(id)),
  }));
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `${map.key}:${id}`, ...corner, rows: view.rows })),
    marks: onePerSpot(views.flatMap(({ view, corner }) => roomMarks(view, corner, signs))),
  };
};

export { dungeonAround };
