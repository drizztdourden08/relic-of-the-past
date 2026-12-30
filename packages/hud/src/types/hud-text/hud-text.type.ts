/* @layer shared-types @kind types */
import type { HudWords } from '../hud-interact';
import type { Paint, Value } from '../hud-value';

type HudTextPad = 'none' | 'zero' | 'space';

interface HudTextFormat { digits?: number; pad?: HudTextPad }

type HudTextSpriteSet = 'hud-digits' | 'pause-letters';

type HudFontFamily = 'game' | 'sans' | 'mono' | 'title';

type HudTextFace =
  | { from: 'sprite'; set: HudTextSpriteSet }
  | { from: 'font'; family: HudFontFamily; size: number; weight?: number };

interface HudTextStroke { width: Value; color: Paint }

type HudTextAlign = 'start' | 'center' | 'end';

type HudLetterCase = 'upper' | 'small-caps';

interface HudTextSpec {
  type: 'text';
  value: Value | HudWords;
  format?: HudTextFormat;
  face: HudTextFace;
  color?: Paint;
  stroke?: HudTextStroke;
  underline?: HudTextStroke;
  align?: HudTextAlign;
  tracking?: number;
  letterCase?: HudLetterCase;
  slant?: boolean;
  even?: boolean;
  wrap?: boolean;
  lines?: Value;
}

export type {
  HudFontFamily,HudTextAlign, HudTextFace, HudTextFormat, HudTextPad, HudTextSpec, HudTextSpriteSet,
  HudTextStroke,
};
