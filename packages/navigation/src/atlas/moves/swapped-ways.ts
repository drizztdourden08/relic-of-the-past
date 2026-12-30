/* @layer bridge-wasm @kind logic */
import type { AtlasWay } from '@rotp/game-data/world-atlas';
import { AREA_PREFIX, CAME_PREFIX, NEEDS_OF_THE_PLACE } from './atlas-moves.constants';
import type { AtlasDoorMove, DoorPairs } from './atlas-moves.type';

const cameByDoor = (needs: AtlasWay['needs'], place: number, door: number): AtlasWay['needs'] =>
  needs?.map((need) => need.replace(`${CAME_PREFIX}${AREA_PREFIX}${place}`, `${CAME_PREFIX}${AREA_PREFIX}${door}`));

const swappedWays = (doors: readonly AtlasDoorMove[], pairs: DoorPairs): ReadonlyMap<AtlasWay, AtlasWay | null> =>
  new Map(doors.flatMap(({ door, leadsTo }): (readonly [AtlasWay, AtlasWay | null])[] => {
    const [own, behind] = [pairs.of(door), leadsTo ? pairs.of(leadsTo) : undefined];
    if (!own) return [];
    if (!leadsTo || !behind) return [[own.way, null]];
    const needs = [
      ...(NEEDS_OF_THE_PLACE.has(door.entrance) ? [] : own.way.needs ?? []),
      ...(NEEDS_OF_THE_PLACE.has(leadsTo.entrance) ? behind.way.needs ?? [] : []),
    ];
    return [
      [own.way, { ...own.way, to: behind.way.to, land: behind.way.land, needs }],
      [behind.back, { ...behind.back, to: own.back.to, land: own.back.land, needs: cameByDoor(behind.back.needs, leadsTo.area, door.area) }],
    ];
  }));

export { swappedWays };
