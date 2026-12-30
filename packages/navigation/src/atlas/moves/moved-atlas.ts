/* @layer bridge-wasm @kind logic */
import type { AtlasFile, AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import { doorPairs } from './door-pairs';
import { swappedWays } from './swapped-ways';
import type { AtlasMoves } from './atlas-moves.type';

const movedAtlas = (files: readonly AtlasFile[], { doors = [] }: AtlasMoves): readonly AtlasFile[] => {
  if (doors.length === 0) return files;
  const swapped = swappedWays(doors, doorPairs(new Map(files.flatMap(({ places }) => Object.entries(places)))));
  const placeAsMoved = (record: AtlasPlaceRecord): AtlasPlaceRecord => ({
    ...record,
    ways: record.ways.flatMap((way) => {
      const next = swapped.get(way);
      return next === null ? [] : [next ?? way];
    }),
  });
  return files.map((file) => ({
    ...file, places: Object.fromEntries(Object.entries(file.places).map(([id, record]) => [id, placeAsMoved(record)])),
  }));
};

export { movedAtlas };
