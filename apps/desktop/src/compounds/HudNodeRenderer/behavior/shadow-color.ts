/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudShadow } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';
import { paintToCss } from './paint-to-css';

const shadowColor = ({ color, opacity }: HudShadow, scope: StyleScope): string => {
  const css = paintToCss(color, scope) ?? 'transparent';
  if (opacity === undefined) return css;
  const share = Math.min(1, Math.max(0, resolveValue(opacity, scope)));
  return `color-mix(in srgb, ${css} ${share * 100}%, transparent)`;
};

export { shadowColor };
