/* @layer renderer-widgets @kind logic */
import type { PadOverlayState } from '@drizztdourden08/brock-input/renderer';
import type { PadPart } from '@app/input/pad-art';
import { STICK_MOVED } from '../ControlsWidget.constants';

const isPartHeld = ({ anchor, kind }: PadPart, state: PadOverlayState): boolean => {
  const { pressed = false, value = 0, x = 0, y = 0, dpad } = state[anchor] ?? {};
  if (kind === 'dpad') return Object.values(dpad ?? {}).some(Boolean);
  if (kind === 'analog') return value > 0;
  return pressed || (kind === 'stick' && Math.hypot(x, y) >= STICK_MOVED);
};

export { isPartHeld };
