/* @layer shared-types @kind types */
import type { Value } from '../hud-value';

type HudShapeKind = 'heart' | 'magic-bar';

type HudShapeLook = 'glossy' | 'flat' | 'picture';

interface HudShapeOutlineStep { from: number; color: string }

interface HudShapeOutline { width: Value; steps: HudShapeOutlineStep[]; of?: Value; rimWidth?: Value }

interface HudShapeColors { fill: string; empty: string; rim: string }

interface HudShapePictures { full: string; empty?: string; from?: Value; to?: Value }

interface HudShapeSpec {
  type: 'shape';
  shape: HudShapeKind;
  fill: Value;
  armor?: Value;
  bands?: Value;
  look?: HudShapeLook;
  outline?: HudShapeOutline;
  colors?: HudShapeColors;
  pictures?: HudShapePictures;
}

export type {
  HudShapeColors, HudShapeKind, HudShapeLook, HudShapeOutline, HudShapeOutlineStep, HudShapePictures, HudShapeSpec,
};
