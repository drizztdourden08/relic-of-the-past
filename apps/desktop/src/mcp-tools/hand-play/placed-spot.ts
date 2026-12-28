/* @layer renderer-app @kind logic */
import { UNROUTED } from '@rotp/navigation';
import { floorSpot } from './floor-spot';
import { HITBOX_TOP_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { TOUCH_PX } from './screen-checks.constants';
import type { CheckSpot, PlacedItem } from './screen-checks.type';

const placedSpot = ({ tile }: PlacedItem, { screen: { origin, base }, ground: { field, routes } }: LiveScreen): CheckSpot => {
  const spot = floorSpot(origin, tile);
  const { x, y } = spot.position;
  const reachable = field.nodes.some((node) => routes.costOf(node) < UNROUTED
    && Math.abs(node.at.x - x) <= TOUCH_PX.across && Math.abs(node.at.y - y + HITBOX_TOP_PX) <= TOUCH_PX.along);
  return { ...spot, reachable, fronts: [{ row: base.row + spot.tile.row, col: base.col + spot.tile.col }] };
};

export { placedSpot };
