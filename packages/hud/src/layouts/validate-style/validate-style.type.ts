/* @layer shared-hud @kind types */
import type { Paint } from '../../types/hud-value';
import type {
  HudBorder, HudBoxStyle, HudFrame, HudOutline, HudRadius, HudShadow, HudStretched, HudTexture, HudTint,
} from '../../types/hud-style';
import type { ValueContext } from '../validate-value.type';

interface PaintOptions {
  required?: boolean;
  context?: ValueContext;
}

interface StyleParts {
  background: Paint | undefined;
  border: HudBorder | undefined;
  radius: HudRadius | undefined;
  corner: HudBoxStyle['corner'];
  frame: HudFrame | undefined;
  picture: HudStretched | undefined;
  texture: HudTexture | undefined;
  shadow: HudShadow[] | undefined;
  outline: HudOutline | undefined;
  tint: HudTint | undefined;
}

export type { PaintOptions, StyleParts };
