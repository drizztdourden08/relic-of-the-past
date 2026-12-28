/* @layer renderer-widgets @kind logic */
import type { PadOverlayState } from '@drizztdourden08/brock-input/renderer';
import type { PadPart } from '@app/input/pad-art';
import { STICK_MOVED } from '../ControlsWidget.constants';

const isStickMoved = (x = 0, y = 0): boolean => Math.hypot(x, y) >= STICK_MOVED;

const isPartHeld = ({ anchor, kind }: PadPart, state: PadOverlayState): boolean => {
  const { pressed = false, value = 0, x, y, dpad } = state[anchor] ?? {};
  if (kind === 'dpad') return Object.values(dpad ?? {}).some(Boolean);
  if (kind === 'analog') return value > 0;
  return pressed || (kind === 'stick' && isStickMoved(x, y));
};

export { isPartHeld };
