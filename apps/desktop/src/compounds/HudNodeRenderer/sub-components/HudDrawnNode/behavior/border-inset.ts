/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudBoxStyle } from '@rotp/hud';
import type { StyleScope } from '../../../behavior/hud-node-style.type';

const borderInset = (style: HudBoxStyle | undefined, scope: StyleScope, unit: number): string => {
  const { border } = style ?? {};
  if (!border) return '0px';
  const width = resolveValue(border.width, scope) * unit;
  const { top = true, right = true, bottom = true, left = true } = border.sides ?? {};
  return [top, right, bottom, left].map((drawn) => `${drawn ? width : 0}px`).join(' ');
};

export { borderInset };
