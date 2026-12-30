/* @layer bridge-wasm @kind logic */
import type { AtlasFile, AtlasPlaceId, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import { doorPairs } from './door-pairs';
import { swappedWays } from './swapped-ways';
import { worldsBehind } from './worlds-behind';
import type { AtlasMoves } from './atlas-moves.type';

const movedAtlas = (files: readonly AtlasFile[], { doors = [] }: AtlasMoves): readonly AtlasFile[] => {
  if (doors.length === 0) return files;
  const places = new Map(files.flatMap(({ places: held }) => Object.entries(held)));
  const pairs = doorPairs(places);
  const swapped = swappedWays(doors, pairs);
  const worldOf = worldsBehind(places, doors, pairs);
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
