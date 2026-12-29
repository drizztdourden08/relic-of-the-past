/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import type { AtlasGraph } from '../atlas';

const REACH = 3;

const nearestNode = ({ places, placeOf }: AtlasGraph, id: AtlasPlaceId, spot: { floor: number; row: number; column: number }): number => {
  const place = places[placeOf.get(id) ?? -1];
  if (!place) return -1;
  const { span, nodes } = place;
  let best = { node: -1, gap: Number.POSITIVE_INFINITY };
  for (const floor of [spot.floor, 1 - spot.floor]) {
    for (let down = -REACH; down <= REACH; down += 1) {
      for (let right = -REACH; right <= REACH; right += 1) {
        const [row, column] = [spot.row + down, spot.column + right];
        if (row < 0 || column < 0 || row >= span || column >= span) continue;
        const node = nodes[(floor * span + row) * span + column] ?? -1;
        const gap = Math.abs(down) + Math.abs(right) + (floor === spot.floor ? 0 : REACH * 2);
        if (node >= 0 && gap < best.gap) best = { node, gap };
      }
    }
  }
  return best.node;
};

export { nearestNode };
