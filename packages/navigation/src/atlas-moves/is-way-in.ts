/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasWay } from '@rotp/game-data/world-atlas';
import type { AtlasDoor } from './atlas-moves.type';
import { insideOf } from './inside-of';
import { outsideOf } from './outside-of';

const isWayIn = (place: AtlasPlaceId, way: AtlasWay, door: AtlasDoor): boolean =>
  place === outsideOf(door) && way.entrance === door.entrance && way.to === insideOf(door);

export { isWayIn };
