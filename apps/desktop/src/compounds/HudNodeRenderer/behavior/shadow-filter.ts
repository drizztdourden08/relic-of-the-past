/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudShadow } from '@rotp/hud';
import { BLUR_TO_DEVIATION } from './hud-node-style.constants';
import type { StyleScope } from './hud-node-style.type';
import { shadowColor } from './shadow-color';

const shadowFilter = (layer: HudShadow, scope: StyleScope, unit: number): string => {
  const [x, y, blur] = [layer.x, layer.y, layer.blur].map((value) => resolveValue(value, scope) * unit);
  return `drop-shadow(${x}px ${y}px ${(blur ?? 0) * BLUR_TO_DEVIATION}px ${shadowColor(layer, scope)})`;
};

export { shadowFilter };
