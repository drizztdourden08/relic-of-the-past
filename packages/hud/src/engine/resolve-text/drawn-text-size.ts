/* @layer shared-hud @kind logic */
import { drawnTextWidth } from './drawn-text-width';
import { textIntrinsicSize } from './text-intrinsic-size';
import type { HudTextSpec } from '../../types/hud-text';
import type { Size } from '../../layouts/geometry.type';

const drawnTextSize = (text: string, spec: HudTextSpec): Size => {
  const { w, h } = textIntrinsicSize(text, spec.face);
  return { w: text ? Math.max(1, drawnTextWidth(text, spec)) : w, h };
};

export { drawnTextSize };
