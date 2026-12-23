/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { CSSProperties } from 'react';
import type { HudBorder, HudBoxStyle, HudShadow } from '@rotp/hud';
import { backgroundCss } from './background-css';
import { BORDER_SIDE_CAPS, BORDER_SIDES } from './hud-node-style.constants';
import { cornerCss } from './corner-css';
import { paintToCss } from './paint-to-css';
import { radiusCss } from './radius-css';
import type { StyleScope } from './hud-node-style.type';

const num = (value: Parameters<typeof resolveValue>[0], scope: StyleScope): number => resolveValue(value, scope);

const borderCss = (border: HudBorder | undefined, scope: StyleScope, unit: number): CSSProperties => {
  if (border === undefined) return {};
  const width = num(border.width, scope) * unit;
  const color = paintToCss(border.color, scope) ?? 'transparent';
  const style = border.style ?? 'solid';
  const css: CSSProperties = {};
  BORDER_SIDES.forEach((side) => {
    const drawn = border.sides?.[side] ?? true;
    const cap = BORDER_SIDE_CAPS[side];
    (css as Record<string, string>)[`border${cap}Width`] = `${drawn ? width : 0}px`;
    (css as Record<string, string>)[`border${cap}Style`] = style;
    (css as Record<string, string>)[`border${cap}Color`] = color;
  });
  return css;
};

const shadowCss = (shadow: readonly HudShadow[] | undefined, scope: StyleScope, unit: number): CSSProperties => {
  if (!shadow?.length) return {};
  const boxShadow = shadow.map((layer) => {
    const x = num(layer.x, scope) * unit;
    const y = num(layer.y, scope) * unit;
    const blur = num(layer.blur, scope) * unit;
    const spread = layer.spread !== undefined ? num(layer.spread, scope) * unit : 0;
    const color = paintToCss(layer.color, scope) ?? 'transparent';
    return `${layer.inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${color}`;
  }).join(', ');
  return { boxShadow };
};

const styleToCss = (style: HudBoxStyle | undefined, scope: StyleScope, unit = 1): CSSProperties => {
  if (style === undefined) return {};
  return {
    ...backgroundCss(style.background, scope),
    ...borderCss(style.border, scope, unit),
    ...radiusCss(style.radius, scope, unit),
    ...cornerCss(style.corner),
    ...shadowCss(style.shadow, scope, unit),
    ...(style.clip ? { overflow: 'hidden' } : {}),
  };
};

export { styleToCss };
