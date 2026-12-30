/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId, AtlasWay } from '@rotp/game-data/world-atlas';
import type { AtlasDoor } from './atlas-moves.type';
import { CAME } from './atlas-moves.constants';
import { insideOf } from './inside-of';
import { outsideOf } from './outside-of';

const isWayOut = (place: AtlasPlaceId, way: AtlasWay, door: AtlasDoor): boolean => {
  const came = way.needs?.find((need) => need.startsWith(CAME));
  return place === insideOf(door) && way.to === outsideOf(door) && (came === undefined || came === `${CAME}${outsideOf(door)}`);
};

export { isWayOut };
