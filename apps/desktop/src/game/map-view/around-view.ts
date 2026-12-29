/* @layer renderer-lib @kind logic */
import { dungeonAround } from './dungeon-around';
import { interiorAround } from './interior-around';
import { landAround } from './land-around';
import type { MapAround, MapScene } from './map-view.type';

const aroundView = (scene: MapScene): MapAround => {
  const { file, place } = scene;
  if (file.kind === 'dungeon' && place.kind === 'dungeon') return dungeonAround(file.map, place.room, scene);
  if (file.kind === 'interior' && place.kind === 'interior') return interiorAround(file.map, place.room, scene);
  return file.kind === 'outdoor' ? landAround(file.map, scene) : { pieces: [], marks: [], doors: [] };
};

export { aroundView };
