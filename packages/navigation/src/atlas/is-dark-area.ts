/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import { LIGHT_WORLD_AREAS, WORLD_AREAS } from './atlas.constants';

const isDarkArea = (id: AtlasPlaceId): boolean => {
  const [kind, number] = id.split(':');
  const index = Number(number);
  return kind !== 'room' && index >= LIGHT_WORLD_AREAS && index < WORLD_AREAS;
};

export { isDarkArea };
