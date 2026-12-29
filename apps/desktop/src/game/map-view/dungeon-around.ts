/* @layer renderer-lib @kind logic */
import { mapRoomView } from '@rotp/game-data';
import type { DungeonMap } from '@rotp/game-data';
import { onePerSpot } from './one-per-spot';
import { roomCorner } from './room-corner';
import { roomDoorways } from './room-doorways';
import { roomMarks } from './room-marks';
import type { MapAround, MapScene } from './map-view.type';

const dungeonAround = (map: DungeonMap, room: number, { facts, signs }: MapScene): MapAround => {
  const floor = map.rooms[room]?.floor;
  const items = facts.itemsOf(map.palaceIndex);
  const views = Object.entries(map.rooms).filter(([, entry]) => entry.floor === floor).map(([id, entry]) => ({
    id: Number(id), view: mapRoomView(Number(id), entry, items, facts.save), corner: roomCorner({ kind: 'dungeon', map }, Number(id)),
  }));
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `${map.key}:${id}`, ...corner, rows: view.rows })),
    marks: signs.has('chests') ? views.flatMap(({ view, corner }) => roomMarks(view, corner)) : [],
    doors: onePerSpot(
      views.flatMap(({ id, view, corner }) => roomDoorways(view, facts.save.roomWord(id), corner, signs)), 'open',
    ),
  };
};

export { dungeonAround };
