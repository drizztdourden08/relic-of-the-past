/* @layer renderer-lib @kind logic */
import { loadDungeonMap, loadInteriorMaps, loadWorldMap } from '@rotp/game-data';
import type { MapFile, MapPlace } from './map-view.type';

const loadMapOf = async (place: MapPlace): Promise<MapFile> => {
  if (place.kind === 'dungeon') return { kind: 'dungeon', map: await loadDungeonMap(place.key) };
  if (place.kind === 'interior') return { kind: 'interior', map: await loadInteriorMaps() };
  return { kind: 'outdoor', map: await loadWorldMap(place.key) };
};

export { loadMapOf };
