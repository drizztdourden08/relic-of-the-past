/* @layer shared-hud @kind constants */
import type { HudShapeKind, HudShapeLook } from '../types/hud-shape';

const SHAPES: readonly HudShapeKind[] = ['heart', 'magic-bar'];
const SHAPE_LOOKS: readonly HudShapeLook[] = ['glossy', 'flat'];
const SHAPE_KEYS = ['type', 'shape', 'fill', 'armor', 'armorPercent', 'bands', 'look'] as const;
const HEART_ONLY_KEYS = ['armor', 'armorPercent'] as const;

export { HEART_ONLY_KEYS, SHAPE_KEYS, SHAPE_LOOKS, SHAPES };
