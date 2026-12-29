/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import type { DungeonMap } from '@rotp/game-data';
import { useMapPageStore } from '@app/stores/map-page-store';
import { floorPlan } from './floor-plan';
import { knownFloors } from './known-floors';
import type { FloorPlan } from './map-page.type';
import type { MapFacts } from './map-view.type';

const usePageFloor = (map: DungeonMap | null, room: number | null, facts: MapFacts | null): { floors: number[]; plan: FloorPlan | null } => {
  const { floor: asked, noteShown } = useMapPageStore();
  const own = room === null ? 0 : map?.rooms[room]?.floor ?? 0;
  const floors = useMemo(() => (map && facts ? knownFloors(map, own, facts) : []), [facts, map, own]);
  const floor = asked !== null && floors.includes(asked) ? asked : own;
  const plan = useMemo(() => (map && facts ? floorPlan(map, floor, facts) : null), [facts, floor, map]);

  useEffect(() => noteShown({ floor, floors }), [floor, floors, noteShown]);

  return { floors, plan };
};

export { usePageFloor };
