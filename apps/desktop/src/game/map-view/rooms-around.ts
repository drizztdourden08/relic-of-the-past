/* @layer renderer-lib @kind logic */
import type { MapRoomView } from '@rotp/game-data';
import { onePerDoor } from './one-per-door';
import { roomDoorways } from './room-doorways';
import { roomMarks } from './room-marks';
import type { CellPoint, MapAround, MapScene } from './map-view.type';

const roomsAround = (
  key: string, views: readonly { id: number; view: MapRoomView; corner: CellPoint }[], { facts, signs }: MapScene,
): MapAround => ({
  pieces: views.map(({ id, view, corner }) => ({ key: `${key}:${id}`, ...corner, rows: view.rows })),
  marks: signs.has('chests') ? views.flatMap(({ view, corner }) => roomMarks(view, corner)) : [],
  doors: onePerDoor(views.flatMap(({ id, view, corner }) => roomDoorways(view, facts.save.roomWord(id), corner, signs))),
});

export { roomsAround };
