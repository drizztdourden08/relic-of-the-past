/* @layer renderer-lib @kind constants */
import { CONTROLLER_SILHOUETTE_PATHS } from '@drizztdourden08/tessera/composites';
import type { PadShape } from './pad-art.type';

const BUTTON_SCALE = 1.4;

const GAMECUBE_SHAPE: PadShape = {
  outline: CONTROLLER_SILHOUETTE_PATHS.gamecube,
  anchors: {
    'stick.left': { x: 99, y: 88, r: 28 },
    'stick.right': { x: 253, y: 163, r: 24 },
    dpad: { x: 147, y: 163, r: 23 },
    face: { x: 295, y: 88, r: 40 },
    'shoulder.left': { x: 74, y: 20 },
    'shoulder.right': { x: 326, y: 20 },
    'trigger.left': { x: 108, y: 13 },
    'trigger.right': { x: 292, y: 13 },
    'meta.menu': { x: 200, y: 88, r: 16 },
    'meta.guide': { x: 200, y: 56, r: 9 },
    'meta.capture': { x: 170, y: 72, r: 8 },
  },
  box: { x: 34, y: -16, w: 332, h: 272 },
  tweaks: {
    'face.south': { nudge: { dx: 0, dy: -25.6 }, scale: BUTTON_SCALE },
    'face.west': { nudge: { dx: 1.5, dy: 13.9 }, scale: BUTTON_SCALE },
    'face.east': { nudge: { dx: -1.3, dy: -5.2 }, scale: BUTTON_SCALE },
    'face.north': { nudge: { dx: -5.2, dy: 1.3 }, scale: BUTTON_SCALE },
  },
};

export { GAMECUBE_SHAPE };
