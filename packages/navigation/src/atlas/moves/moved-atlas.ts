/* @layer bridge-wasm @kind logic */
import type { AtlasFile, AtlasPlaceId, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import { isDarkArea } from '../is-dark-area';
import { AREA_PREFIX, ROOM_PREFIX } from './atlas-moves.constants';
import { doorPairs } from './door-pairs';
import { roomsBehind } from './rooms-behind';
import { swappedWays } from './swapped-ways';
import type { AtlasMoves } from './atlas-moves.type';

const movedAtlas = (files: readonly AtlasFile[], { doors = [] }: AtlasMoves): readonly AtlasFile[] => {
  if (doors.length === 0) return files;
  const places = new Map(files.flatMap(({ places: held }) => Object.entries(held)));
  const swapped = swappedWays(doors, doorPairs(places));
  const worldOf = new Map<AtlasPlaceId, boolean>(doors.flatMap(({ door, leadsTo }) => (leadsTo === null ? []
    : [...roomsBehind(places, `${ROOM_PREFIX}${leadsTo.room}`)].map((room) => [room, isDarkArea(`${AREA_PREFIX}${door.area}`)] as const))));
  const placeAsMoved = (id: AtlasPlaceId, record: AtlasPlaceRecord): AtlasPlaceRecord => ({
    ...record,
    darkWorld: worldOf.get(id) ?? record.darkWorld ?? false,
    ways: record.ways.flatMap((way) => {
      const next = swapped.get(way);
      return next === null ? [] : [next ?? way];
    }),
  });
  return files.map((file) => ({
    ...file, places: Object.fromEntries(Object.entries(file.places).map(([id, record]) => [id, placeAsMoved(id, record)])),
  }));
};

export { movedAtlas };
