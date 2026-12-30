/* @layer shared-hud @kind types */
import type { Paint } from '../hud-value';

type HudClockLook = 'sky' | 'disc' | 'dial';

interface HudClockSpec {
  type: 'clock';
  look: HudClockLook;
  day: Paint;
  dusk: Paint;
  haze?: Paint;
  night: Paint;
  sun: Paint;
  moon: Paint;
  line: Paint;
}

export type { HudClockLook, HudClockSpec };
