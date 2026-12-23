/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { CSSProperties } from 'react';
import type { HudBorder, HudBoxStyle, HudRadius, HudShadow, Paint } from '@rotp/hud';
import { BORDER_SIDE_CAPS, BORDER_SIDES } from './hud-node-style.constants';
import type { StyleScope } from './hud-node-style.type';

const num = (value: Parameters<typeof resolveValue>[0], scope: StyleScope): number => resolveValue(value, scope);

const paintToCss = (paint: Paint | undefined, scope: StyleScope): string | undefined => {
  if (paint === undefined) return undefined;
  if (typeof paint === 'string') return paint;
  if ('gradient' in paint) {
    const stops = paint.stops.map((stop) => `${stop.color} ${stop.at * 100}%`).join(', ');
    if (paint.gradient === 'linear') return `linear-gradient(${num(paint.angle ?? 0, scope)}deg, ${stops})`;
    return `radial-gradient(circle, ${stops})`;
  }
  return `url("${paint.image}")`;
};

const backgroundCss = (paint: Paint | undefined, scope: StyleScope): CSSProperties => {
  const css = paintToCss(paint, scope);
  if (css === undefined) return {};
  if (typeof paint === 'object' && 'image' in paint) {
    return {
      backgroundImage: css,
      backgroundRepeat: paint.repeat === 'none' || paint.repeat === undefined ? 'no-repeat' : paint.repeat,
      backgroundSize: paint.size === 'tile' || paint.size === undefined ? 'auto' : paint.size,
    };
  }
  return { background: css };
};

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

const radiusCss = (radius: HudRadius | undefined, scope: StyleScope, unit: number): CSSProperties => {
  if (radius === undefined) return {};
  if (Array.isArray(radius)) {
    const [tl, tr, br, bl] = radius.map((corner) => num(corner, scope) * unit);
    return { borderRadius: `${tl}px ${tr}px ${br}px ${bl}px` };
  }
  return { borderRadius: `${num(radius, scope) * unit}px` };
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
    ...shadowCss(style.shadow, scope, unit),
    ...(style.clip ? { overflow: 'hidden' } : {}),
  };
};

export { styleToCss };
