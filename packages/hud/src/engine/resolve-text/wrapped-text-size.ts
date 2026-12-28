/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { drawnTextWidth } from './drawn-text-width';
import { textLineHeight } from './text-line-height';
import { wrapFit } from './wrap-fit';
import type { HudTextSpec } from '../../types/hud-text';
import type { Size } from '../../layouts/geometry.type';
import type { Scope } from '../engine.type';

const wrappedTextSize = (text: string, spec: HudTextSpec, room: number | undefined, scope: Scope): Size => {
  const line = textLineHeight(spec.face);
  if (room === undefined) return { w: 0, h: line * Math.max(1, resolveValue(spec.lines ?? 1, scope)) };
  const { count, factor } = wrapFit(text, spec, room, scope);
  return { w: Math.min(room, drawnTextWidth(text, spec)), h: line * count * factor };
};

export { wrappedTextSize };
