/* @layer renderer-lib @kind logic */
import type { MenuReading } from '@rotp/input-mapping';

const RIGHT_STICK_Y = 3;

const REST = 0.25;

const stickTilt = ({ pads }: MenuReading['sample']): number => {
  const tilts = pads.map(({ axes }) => axes[RIGHT_STICK_Y] ?? 0);
  const most = tilts.reduce((far, tilt) => (Math.abs(tilt) > Math.abs(far) ? tilt : far), 0);
  return Math.abs(most) < REST ? 0 : most;
};

export { stickTilt };
