/* @layer bridge-wasm @kind logic */
import type { AtlasCheckRecord, AtlasPlaceId, AtlasSpots } from '@rotp/game-data/world-atlas';
import type { AtlasGraph } from '../atlas';
import type { Possessions } from './route.type';

const spotsNow = (record: AtlasCheckRecord, here: AtlasPlaceId, { cameFrom }: Possessions): AtlasSpots => {
  const { place, door } = record;
  const isBehindDoor = door === undefined || (here === place && cameFrom === door.place);
  return isBehindDoor ? record : door;
};

const checkNodes = ({ places, placeOf }: AtlasGraph, record: AtlasCheckRecord, here: AtlasPlaceId, has: Possessions): number[] => {
  const { place: id, cells } = spotsNow(record, here, has);
  const place = places[placeOf.get(id) ?? -1];
  if (!place) return [];
  const nodes = cells.length > 0 ? cells.map((cell) => place.nodes[cell] ?? -1) : [...place.nodes];
  return nodes.filter((node) => node >= 0);
};

export { checkNodes };
