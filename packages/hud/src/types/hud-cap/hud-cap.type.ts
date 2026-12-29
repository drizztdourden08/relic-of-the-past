/* @layer shared-types @kind types */
import type { HudControllerKind } from '../hud-controls';
import type { Paint, Value } from '../hud-value';

interface HudCapColor { on: HudControllerKind; at: string; color: Paint }

interface HudCapLetter { color?: Paint; edge?: Paint; size?: Value; x?: Value; y?: Value }

interface HudCap {
  color?: Paint;
  colors?: HudCapColor[];
  letter?: HudCapLetter;
  edge?: Paint;
  edgeWidth?: Value;
  light?: Value;
  shade?: Value;
  pressed?: Value;
}

export type { HudCap, HudCapColor, HudCapLetter };
