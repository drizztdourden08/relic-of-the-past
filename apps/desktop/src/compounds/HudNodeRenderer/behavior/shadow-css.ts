/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { CSSProperties } from 'react';
import type { HudBoxStyle, HudShadow } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';
import { isDrawnBox } from './is-drawn-box';
import { paintToCss } from './paint-to-css';
import { shadowColor } from './shadow-color';

const outlineRing = (style: HudBoxStyle, scope: StyleScope, unit: number): string[] => {
  if (!style.outline || !isDrawnBox(style)) return [];
  const width = Math.max(0, resolveValue(style.outline.width, scope)) * unit;
  return width > 0 ? [`0 0 0 ${width}px ${paintToCss(style.outline.color, scope)}`] : [];
};

const shadowLayer = (layer: HudShadow, scope: StyleScope, unit: number): string => {
  const [x, y, blur, spread] = [layer.x, layer.y, layer.blur, layer.spread ?? 0]
    .map((value) => `${resolveValue(value, scope) * unit}px`);
  return `${layer.inset ? 'inset ' : ''}${x} ${y} ${blur} ${spread} ${shadowColor(layer, scope)}`;
};

const shadowCss = (style: HudBoxStyle, scope: StyleScope, unit: number): CSSProperties => {
  const layers = [
    ...outlineRing(style, scope, unit),
    ...(style.shadow ?? []).map((layer) => shadowLayer(layer, scope, unit)),
  ];
  return layers.length ? { boxShadow: layers.join(', ') } : {};
};

export { shadowCss };
