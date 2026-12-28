/* @layer renderer-lib @kind logic */
import type { ControllerSilhouetteAnchorId, ControllerSlotId } from '@drizztdourden08/brock-input/renderer';
import type { PadSpot, PadSpotArgs } from './pad-art.type';
import { EDGE_RADIUS, FACE_RATIO, FACE_WAYS } from './spot-of.constants';

const anchorIdOf = (slot: ControllerSlotId): ControllerSilhouetteAnchorId => {
  const [group = '', side = ''] = slot.split('.');
  return (group === 'face' || group === 'dpad' ? group : `${group}.${side}`) as ControllerSilhouetteAnchorId;
};

const spotWithin = (anchor: ControllerSlotId, size: number): PadSpot => {
  const way = FACE_WAYS[anchor];
  if (!way) return { x: 0, y: 0, r: size };
  const own = size * FACE_RATIO;
  const reach = size - own;
  return { x: way.x * reach, y: way.y * reach, r: own };
};

const spotOf = ({ part, shape }: PadSpotArgs): PadSpot | null => {
  const id = anchorIdOf(part.anchor);
  const at = shape.anchors[id];
  if (!at) return null;
  const { nudge = { dx: 0, dy: 0 }, scale = 1 } = part;
  const { x, y, r } = spotWithin(part.anchor, at.r ?? EDGE_RADIUS[id] ?? 0);
  return { x: at.x + x + nudge.dx, y: at.y + y + nudge.dy, r: r * scale };
};

export { spotOf };
