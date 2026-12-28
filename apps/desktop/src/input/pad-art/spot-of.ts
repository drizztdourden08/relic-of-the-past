/* @layer renderer-lib @kind logic */
import type { ControllerSilhouetteAnchorId, ControllerSlotId } from '@drizztdourden08/brock-input/renderer';
import type { PadSpot, PadSpotArgs } from './pad-art.type';
import { EDGE_RADIUS, FACE_RATIO, FACE_WAYS } from './spot-of.constants';

const anchorIdOf = (slot: ControllerSlotId): ControllerSilhouetteAnchorId => {
  const [group = '', side = ''] = slot.split('.');
  return (group === 'face' || group === 'dpad' ? group : `${group}.${side}`) as ControllerSilhouetteAnchorId;
};

const spotOf = ({ part, shape }: PadSpotArgs): PadSpot | null => {
  const id = anchorIdOf(part.anchor);
  const at = shape.anchors[id];
  if (!at) return null;
  const { nudge = { dx: 0, dy: 0 }, scale = 1 } = part;
  const way = FACE_WAYS[part.anchor];
  const size = at.r ?? EDGE_RADIUS[id] ?? 0;
  const own = way ? size * FACE_RATIO : size;
  const reach = way ? size - own : 0;
  return { x: at.x + (way?.x ?? 0) * reach + nudge.dx, y: at.y + (way?.y ?? 0) * reach + nudge.dy, r: own * scale };
};

export { spotOf };
