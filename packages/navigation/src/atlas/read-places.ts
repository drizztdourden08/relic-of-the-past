/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasPlace } from './atlas-graph.type';
import { CELL_MARK, LIGHT_WORLD_AREAS, NO_PALACE, WORLD_AREAS } from './atlas.constants';

interface PlaceNodes {
  places: AtlasPlace[];
  place: number[];
  cell: number[];
  swims: number[];
}

const placeHead = (id: AtlasPlaceId, { origin, span, palace, dark, darkWorld }: AtlasPlaceRecord): AtlasPlace => {
  const [kind, number] = id.split(':');
  const index = Number(number);
  const indoors = kind === 'room';
  return {
    id, origin, span, indoors, index,
    palace: palace === undefined || palace === NO_PALACE ? null : palace,
    isDarkRoom: dark === true,
    isDarkWorld: darkWorld === true || (!indoors && index >= LIGHT_WORLD_AREAS && index < WORLD_AREAS),
    nodes: new Int32Array(span * span * 2).fill(-1),
  };
};

const readPlaces = (records: readonly (readonly [AtlasPlaceId, AtlasPlaceRecord])[]): PlaceNodes => {
  const found: PlaceNodes = { places: [], place: [], cell: [], swims: [] };
  for (const [id, record] of records) {
    const head = placeHead(id, record);
    const { span } = record;
    [record.rows, record.lower ?? []].forEach((rows, floor) => rows.forEach((line, row) => {
      for (let column = 0; column < line.length; column += 1) {
        const mark = line[column];
        if (mark === undefined || mark === CELL_MARK.none) continue;
        const cell = (floor * span + row) * span + column;
        head.nodes[cell] = found.place.length;
        found.place.push(found.places.length);
        found.cell.push(cell);
        found.swims.push(mark === CELL_MARK.swim ? 1 : 0);
      }
    }));
    found.places.push(head);
  }
  return found;
};

export { readPlaces };
export type { PlaceNodes };
