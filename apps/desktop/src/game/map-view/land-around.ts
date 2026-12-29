/* @layer renderer-lib @kind logic */
import { mapScreenView } from '@rotp/game-data';
import type { WorldMap } from '@rotp/game-data';
import type { MapMark } from '@app/compounds/HudMap';
import { onePerSpot } from './one-per-spot';
import { roomCorner } from './room-corner';
import type { MapAround, MapScene } from './map-view.type';

const landAround = (map: WorldMap, { facts, signs }: MapScene): MapAround => {
  const views = Object.entries(map.screens).map(([id, screen]) => ({
    id, view: mapScreenView(Number(id), screen, facts.save), corner: roomCorner({ kind: 'outdoor', map }, Number(id)),
  }));
  const marks = views.flatMap(({ view, corner }) => [
    ...view.entrances.map(({ at: [x, y] }): MapMark => ({ kind: 'way-in', x: corner.x + x + 1, y: corner.y + y + 1 })),
    ...view.holes.map(({ at: [x, y] }): MapMark => ({ kind: 'hole', x: corner.x + x + 1, y: corner.y + y + 1 })),
  ]);
  return {
    pieces: views.map(({ id, view, corner }) => ({ key: `land:${id}`, ...corner, rows: view.rows })),
    marks: signs.has('caves') ? onePerSpot(marks, ({ kind }) => (kind === 'hole' ? 0 : 1)) : [],
    doors: [],
  };
};

export { landAround };
