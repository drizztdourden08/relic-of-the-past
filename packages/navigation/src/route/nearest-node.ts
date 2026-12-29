/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import type { AtlasGraph } from '../atlas';
import { needMet } from './need-met';
import { FLOOR_GAP, NEAR_REACH } from './route.constants';
import type { Possessions, RouteSpot } from './route.type';

const nearestNode = ({ places, placeOf, need, needs }: AtlasGraph, id: AtlasPlaceId, spot: RouteSpot, has: Possessions): number => {
  const place = places[placeOf.get(id) ?? -1];
  if (!place) return -1;
  const { span, nodes } = place;
  const isOpen = (node: number): boolean => node >= 0 && needMet(needs[need[node] ?? 0] ?? '', has);
  let best = { node: -1, gap: Number.POSITIVE_INFINITY };
  for (const floor of [spot.floor, 1 - spot.floor]) {
    for (let down = -NEAR_REACH; down <= NEAR_REACH; down += 1) {
      for (let right = -NEAR_REACH; right <= NEAR_REACH; right += 1) {
        const [row, column] = [spot.row + down, spot.column + right];
        if (row < 0 || column < 0 || row >= span || column >= span) continue;
        const node = nodes[(floor * span + row) * span + column] ?? -1;
        const gap = Math.abs(down) + Math.abs(right) + (floor === spot.floor ? 0 : FLOOR_GAP);
        if (gap < best.gap && isOpen(node)) best = { node, gap };
      }
    }
  }
  return best.node;
};

export { nearestNode };
