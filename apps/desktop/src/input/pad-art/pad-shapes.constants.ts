/* @layer renderer-lib @kind constants */
import { CONTROLLER_SILHOUETTE_ANCHORS } from '@drizztdourden08/brock-input/renderer';
import type { ControllerSilhouetteVariant } from '@drizztdourden08/brock-input/renderer';
import { CONTROLLER_SILHOUETTE_PATHS } from '@drizztdourden08/tessera/composites';
import { GAMECUBE_SHAPE } from './gamecube-shape.constants';
import type { PadBox, PadLook, PadShape } from './pad-art.type';

const GRIP_BOX: PadBox = { x: 34, y: -16, w: 332, h: 272 };

const FLAT_BOX: PadBox = { x: 8, y: 10, w: 384, h: 208 };

const shapeOf = (variant: ControllerSilhouetteVariant, box: PadBox): PadShape => ({
  outline: CONTROLLER_SILHOUETTE_PATHS[variant],
  anchors: CONTROLLER_SILHOUETTE_ANCHORS[variant],
  box,
});

const symmetric = shapeOf('symmetric', { ...GRIP_BOX, x: 22, w: 356 });

const nintendo = shapeOf('nintendo', GRIP_BOX);

const PAD_SHAPES: Readonly<Record<PadLook, PadShape>> = {
  xbox: shapeOf('offset', GRIP_BOX),
  playstation: {
    ...symmetric,
    anchors: { ...symmetric.anchors, 'meta.capture': { x: 200, y: 162, r: 4 } },
    tweaks: { 'meta.view': { scale: 1.5 }, 'meta.menu': { scale: 1.5 } },
  },
  nintendo: {
    ...nintendo,
    anchors: { ...nintendo.anchors, 'shoulder.left': { x: 114.5, y: 41 }, 'shoulder.right': { x: 286, y: 41 } },
    tweaks: {
      'meta.view': { scale: 1.35 }, 'meta.menu': { scale: 1.35 },
      'meta.guide': { scale: 1.35, nudge: { dx: 0, dy: 6 } }, 'meta.capture': { scale: 1.35, nudge: { dx: 0, dy: 6 } },
    },
  },
  gamecube: GAMECUBE_SHAPE,
  snes: shapeOf('pad', FLAT_BOX),
  generic: shapeOf('offset', GRIP_BOX),
};

export { PAD_SHAPES };
