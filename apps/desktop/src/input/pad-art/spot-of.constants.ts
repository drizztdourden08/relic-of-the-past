/* @layer renderer-lib @kind constants */
import type { ControllerSilhouetteAnchorId, ControllerSlotId } from '@drizztdourden08/brock-input/renderer';
import type { PadSpot } from './pad-art.type';

const FACE_RATIO = 0.36;

const FACE_WAYS: Readonly<Partial<Record<ControllerSlotId, Pick<PadSpot, 'x' | 'y'>>>> = {
  'face.north': { x: 0, y: -1 },
  'face.east': { x: 1, y: 0 },
  'face.south': { x: 0, y: 1 },
  'face.west': { x: -1, y: 0 },
};

const EDGE_RADIUS: Readonly<Partial<Record<ControllerSilhouetteAnchorId, number>>> = {
  'shoulder.left': 8, 'shoulder.right': 8, 'trigger.left': 6, 'trigger.right': 6,
};

export { EDGE_RADIUS, FACE_RATIO, FACE_WAYS };
