/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudNode, HudTint, Paint } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';
import { isDrawnBox } from './is-drawn-box';
import { outlineFilter } from './outline-filter';
import { shadesItsArt } from './shades-its-art';
import { shadowFilter } from './shadow-filter';
import { tintFilter } from './tint-filter';

const flatColor = (paint: Paint): string => (typeof paint === 'string' ? paint : '#000');

const tintOf = ({ color, mode = 'multiply', amount = 1 }: HudTint, scope: StyleScope): string => (
  tintFilter(flatColor(color), mode, resolveValue(amount, scope))
);

const filterCss = (node: HudNode, scope: StyleScope, unit: number): string | undefined => {
  const { style } = node;
  if (!style) return undefined;
  const filters: string[] = [];
  if (style.outline && !isDrawnBox(style)) {
    const width = resolveValue(style.outline.width, scope);
    const outline = outlineFilter(width, flatColor(style.outline.color));
    if (outline) filters.push(outline);
  }
  if (style.tint) filters.push(tintOf(style.tint, scope));
  if (style.shadow && shadesItsArt(node)) {
    filters.push(...style.shadow.filter(({ inset }) => !inset).map((layer) => shadowFilter(layer, scope, unit)));
  }
  return filters.length ? filters.join(' ') : undefined;
};

export { filterCss };
