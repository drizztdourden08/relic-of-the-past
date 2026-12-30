/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import { isDarkArea } from '../is-dark-area';
import { AREA_PREFIX, ROOM_PREFIX } from './atlas-moves.constants';
import { roomsBehind } from './rooms-behind';
import type { AtlasDoorMove, AtlasPlaces, DoorPairs } from './atlas-moves.type';

const worldsBehind = (places: AtlasPlaces, doors: readonly AtlasDoorMove[], { into }: DoorPairs): ReadonlyMap<AtlasPlaceId, boolean> => {
  const areasOf = new Map([...into].map(([room, areas]) => [room, [...areas]]));
  const movedAway = new Set(doors.map(({ door }) => `${ROOM_PREFIX}${door.room}`));
  movedAway.forEach((room) => areasOf.set(room, []));
  for (const { door, leadsTo } of doors) if (leadsTo) areasOf.get(`${ROOM_PREFIX}${leadsTo.room}`)?.push(`${AREA_PREFIX}${door.area}`);
  return new Map([...movedAway].flatMap((first) => {
    const rooms = [...roomsBehind(places, first)];
    const areas = rooms.flatMap((room) => areasOf.get(room) ?? []);
    return areas.length === 0 ? [] : rooms.map((room) => [room, areas.every(isDarkArea)] as const);
  }));
};

export { worldsBehind };
