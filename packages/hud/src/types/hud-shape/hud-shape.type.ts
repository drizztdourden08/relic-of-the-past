/* @layer shared-types @kind types */
import type { Value } from '../hud-value';

type HudShapeKind = 'heart' | 'magic-bar';

type HudShapeLook = 'glossy' | 'flat';

interface HudShapeSpec {
  type: 'shape';
  shape: HudShapeKind;
  fill: Value;
  armor?: Value;
  bands?: Value;
  look?: HudShapeLook;
}

export type { HudShapeKind, HudShapeLook, HudShapeSpec };
