/* @layer renderer-lib @kind logic */
import type { MenuReading } from '@rotp/input-mapping';
import { NO_TILT, RIGHT_STICK_X, RIGHT_STICK_Y, STICK_REST } from './menu-presses.constants';
import type { StickTilt } from './menu-presses.type';

const pushOf = ({ x, y }: StickTilt): number => Math.hypot(x, y);

const stickTilt = ({ pads }: MenuReading['sample']): StickTilt => {
  const most = pads.map(({ axes }) => ({ x: axes[RIGHT_STICK_X] ?? 0, y: axes[RIGHT_STICK_Y] ?? 0 }))
    .reduce((far, tilt) => (pushOf(tilt) > pushOf(far) ? tilt : far), NO_TILT);
  const push = pushOf(most);
  if (push < STICK_REST) return NO_TILT;
  const part = Math.min(1, (push - STICK_REST) / (1 - STICK_REST)) / push;
  return { x: most.x * part, y: most.y * part };
};

export { stickTilt };
