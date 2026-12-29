/* @layer renderer-lib @kind logic */
import type { MenuReading } from '@rotp/input-mapping';
import { RIGHT_STICK_Y, STICK_REST } from './menu-presses.constants';

const stickTilt = ({ pads }: MenuReading['sample']): number => {
  const tilts = pads.map(({ axes }) => axes[RIGHT_STICK_Y] ?? 0);
  const most = tilts.reduce((far, tilt) => (Math.abs(tilt) > Math.abs(far) ? tilt : far), 0);
  return Math.abs(most) < STICK_REST ? 0 : most;
};

export { stickTilt };
