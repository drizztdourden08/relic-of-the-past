/* @layer renderer-lib @kind logic */
import type { DungeonMap } from '@rotp/game-data';
import { bossSpot } from './boss-spot';
import { floorPlan } from './floor-plan';
import type { MapFacts } from './map-view.type';

const knownFloors = (map: DungeonMap, own: number, facts: MapFacts): number[] => {
  const bossFloor = bossSpot(map, facts)?.floor;
  return map.floors.map((_, index) => index)
    .filter((index) => index === own || index === bossFloor || floorPlan(map, index, facts).rooms.length > 0);
};

export { knownFloors };
