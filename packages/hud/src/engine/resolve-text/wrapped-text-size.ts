/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { drawnTextWidth } from './drawn-text-width';
import { textLineHeight } from './text-line-height';
import { wrapText } from './wrap-text';
import type { HudTextSpec } from '../../types/hud-text';
import type { Size } from '../../layouts/geometry.type';
import type { Scope } from '../engine.type';

const wrappedTextSize = (text: string, spec: HudTextSpec, room: number | undefined, scope: Scope): Size => {
  const most = spec.lines === undefined ? Infinity : Math.max(1, resolveValue(spec.lines, scope));
  const line = textLineHeight(spec.face);
  if (room === undefined) return { w: 0, h: line * (Number.isFinite(most) ? most : 1) };
  const count = Math.max(1, Math.min(most, wrapText(text, spec, room).length));
  return { w: Math.min(room, drawnTextWidth(text, spec)), h: line * count };
};

export { wrappedTextSize };
