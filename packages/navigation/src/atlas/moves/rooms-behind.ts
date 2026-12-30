/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import { ROOM_PREFIX } from './atlas-moves.constants';
import type { AtlasPlaces } from './atlas-moves.type';

const roomsBehind = (places: AtlasPlaces, first: AtlasPlaceId): ReadonlySet<AtlasPlaceId> => {
  const rooms = new Set([first]);
  for (const room of rooms) {
    for (const { kind, to } of places.get(room)?.ways ?? []) if (kind !== 'trick' && to.startsWith(ROOM_PREFIX)) rooms.add(to);
  }
  return rooms;
};

export { roomsBehind };
