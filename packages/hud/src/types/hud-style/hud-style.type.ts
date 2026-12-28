/* @layer shared-types @kind types */
import type { Paint, Value } from '../hud-value';

interface HudBorderSides { top?: boolean; right?: boolean; bottom?: boolean; left?: boolean }

type HudBorderStyle = 'solid' | 'dashed' | 'dotted';

interface HudBorder {
  width: Value;
  color: Paint;
  style?: HudBorderStyle;
  sides?: HudBorderSides;
}

type HudRadius = Value | [Value, Value, Value, Value];

type HudCorner = 'round' | 'cut';

interface HudShadow {
  x: Value;
  y: Value;
  blur: Value;
  spread?: Value;
  color: Paint;
  opacity?: Value;
  inset?: boolean;
}

interface HudOutline {
  width: Value;
  color: Paint;
}

type HudTintMode = 'multiply' | 'replace';

interface HudTint {
  color: Paint;
  mode?: HudTintMode;
  amount?: Value;
}

type HudFrameArt = 'green' | 'blue' | 'yellow' | 'grey' | 'red';

interface HudFrame {
  art: HudFrameArt;
  size?: Value;
}

interface HudStretched {
  file: string;
  zoom?: Value;
  repeat?: boolean;
  cut?: boolean;
}

type HudBlend = 'normal' | 'multiply' | 'screen' | 'overlay' | 'soft-light';

interface HudTexture {
  file: string;
  zoom?: Value;
  opacity?: Value;
  blend?: HudBlend;
}

interface HudBoxStyle {
  picture?: HudStretched;
  texture?: HudTexture;
  background?: Paint;
  border?: HudBorder;
  radius?: HudRadius;
  corner?: HudCorner | [HudCorner, HudCorner, HudCorner, HudCorner];
  shadow?: HudShadow[];
  outline?: HudOutline;
  tint?: HudTint;
  clip?: boolean;
  frame?: HudFrame;
}

export type {
  HudBlend, HudBorder, HudBorderSides, HudBorderStyle, HudBoxStyle, HudCorner, HudFrame, HudFrameArt, HudOutline, HudRadius, HudShadow,
  HudStretched, HudTexture, HudTint, HudTintMode,
};
