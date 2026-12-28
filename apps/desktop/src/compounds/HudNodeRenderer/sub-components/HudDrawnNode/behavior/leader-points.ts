/* @layer renderer-hud @kind logic */
import { placedById, resolveValue } from '@rotp/hud';
import type { PlacedNode } from '@rotp/hud';
import { drawnSpot, positionSpot } from '@app/input/pad-art';
import type { PadSpot } from '@app/input/pad-art';
import type { LinePoint } from '../HudDrawnNode.type';
import { leaderLane } from './leader-lane';
import { leaderOf } from './leader-of';
import { STRAIGHT } from './leader-points.constants';
import type { Leader, LeaderArgs } from './leader-points.type';
import { padFit } from './pad-fit';

const DPAD_SPOTS = ['DPAD_UP', 'DPAD_DOWN', 'DPAD_LEFT', 'DPAD_RIGHT'];

const leaderPoints = ({ placed, nodes, pad, controller, dataScope }: LeaderArgs): LinePoint[] => {
  if (!controller || controller.look === 'keyboard') return [];
  const { look, parts, positions } = controller;
  const fit = padFit(pad.rect, look);
  const spots = [
    ...parts.filter(({ kind }) => kind !== 'dpad').map((part) => drawnSpot(part, look)),
    ...DPAD_SPOTS.map((position) => positionSpot(position, look)),
  ].filter((spot): spot is PadSpot => spot !== null);

  const leaders = nodes.flatMap(({ id, node }: PlacedNode): Leader[] => {
    if (node.kind !== 'element' || node.element.type !== 'link' || node.element.slot === undefined) return [];
    const from = placedById(nodes, node.element.from);
    const spot = positionSpot(positions[resolveValue(node.element.slot, dataScope)] ?? '', look);
    if (!from || !spot) return [];
    const others = spots.filter(({ x, y }) => x !== spot.x || y !== spot.y);
    return [leaderOf({ rect: from.rect, spot, others, fit, id })];
  });

  const own = leaders.find(({ id }) => id === placed.id);
  if (!own) return [];
  const { start, end, level } = own;
  const lane = leaderLane(own, leaders, fit);
  const bends = Math.abs(level - start.y) < STRAIGHT ? [] : [{ x: lane, y: start.y }, { x: lane, y: level }];
  return [start, ...bends, ...(level === end.y ? [] : [{ x: end.x, y: level }]), end];
};

export { leaderPoints };
