/* @layer shared-hud @kind types */
import type { HudLetterCase, HudTextSpec } from '../types/hud-text';
import type { Paint, Value } from '../types/hud-value';

interface TextPaintParts {
  color: Paint | undefined;
  stroke: { width: Value; color: Paint } | undefined;
  align: 'start' | 'center' | 'end' | undefined;
  tracking: number | undefined;
  letterCase: HudLetterCase | undefined;
}

type TextPaintFragment = Partial<Pick<HudTextSpec, 'color' | 'stroke' | 'align' | 'tracking' | 'letterCase'>>;

export type { TextPaintFragment, TextPaintParts };
