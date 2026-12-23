/* @layer shared-hud @kind constants */
import type { HudShapeKind, HudShapeLook } from '../types/hud-shape';

const SHAPES: readonly HudShapeKind[] = ['heart', 'magic-bar'];
const SHAPE_LOOKS: readonly HudShapeLook[] = ['glossy', 'flat'];
const SHAPE_KEYS = ['type', 'shape', 'fill', 'armor', 'bands', 'look', 'outline', 'colors'] as const;
const FLAT_ONLY_KEYS = ['outline', 'colors'] as const;
const OUTLINE_KEYS = ['width', 'steps', 'of', 'rimWidth'] as const;
const OUTLINE_STEP_KEYS = ['from', 'color'] as const;
const SHAPE_COLOR_KEYS = ['fill', 'empty', 'rim'] as const;

export { FLAT_ONLY_KEYS, OUTLINE_KEYS, OUTLINE_STEP_KEYS, SHAPE_COLOR_KEYS, SHAPE_KEYS, SHAPE_LOOKS, SHAPES };
