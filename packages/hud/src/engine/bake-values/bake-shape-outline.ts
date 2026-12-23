/* @layer shared-hud @kind logic */
import { bakeValue } from './bake-value';
import type { HudShapeOutline } from '../../types/hud-shape';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakeShapeOutline = (outline: HudShapeOutline, scope: Scope): HudShapeOutline => ({
  ...outline,
  width: bakeValue(outline.width, scope) as Value,
  ...(outline.of !== undefined ? { of: bakeValue(outline.of, scope) } : {}),
  ...(outline.rimWidth !== undefined ? { rimWidth: bakeValue(outline.rimWidth, scope) } : {}),
});

export { bakeShapeOutline };
