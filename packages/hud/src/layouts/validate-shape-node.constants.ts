/* @layer shared-hud @kind constants */
import type { HudShapeKind, HudShapeLook } from '../types/hud-shape';

const SHAPES: readonly HudShapeKind[] = ['heart', 'magic-bar'];
const SHAPE_LOOKS: readonly HudShapeLook[] = ['glossy', 'flat'];
const SHAPE_KEYS = ['type', 'shape', 'fill', 'armor', 'bands', 'look'] as const;

export { SHAPE_KEYS, SHAPE_LOOKS, SHAPES };
