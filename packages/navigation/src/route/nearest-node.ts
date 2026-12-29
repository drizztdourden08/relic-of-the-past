/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceId } from '@rotp/game-data/world-atlas';
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { needMet } from './need-met';
import { FLOOR_GAP, NEAR_STEPS } from './route.constants';
import type { Possessions, RouteSpot } from './route.type';

const spotsAround = ({ floor, row, column }: RouteSpot, span: number): (RouteSpot & { gap: number })[] =>
  [floor, 1 - floor].flatMap((level) => NEAR_STEPS.flatMap((down) => NEAR_STEPS.map((right) => ({
    floor: level,
    row: row + down,
    column: column + right,
    gap: Math.abs(down) + Math.abs(right) + (level === floor ? 0 : FLOOR_GAP),
  })))).filter((spot) => Math.min(spot.row, spot.column) >= 0 && Math.max(spot.row, spot.column) < span);

const nearestNode = ({ places, need, needs }: AtlasGraph, id: AtlasPlaceId, from: RouteSpot, has: Possessions): number => {
  const place = places.find((candidate) => candidate.id === id);
  if (!place) return -1;
  const { span, nodes } = place;
  const isOpen = (node: number): boolean => node >= 0 && needMet(String(needs[valueAt(need, node)]), has);
  const [best] = spotsAround(from, span)
    .map(({ floor, row, column, gap }) => ({ gap, node: valueAt(nodes, (floor * span + row) * span + column, -1) }))
    .filter(({ node }) => isOpen(node))
    .sort((a, b) => a.gap - b.gap);
  return best ? best.node : -1;
};

export { nearestNode };
