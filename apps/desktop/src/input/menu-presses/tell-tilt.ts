/* @layer renderer-lib @kind logic */
import type { MenuReading } from '@rotp/input-mapping';
import { stickTilt } from './stick-tilt';
import type { MenuReaderInput } from './menu-presses.type';

const tellTilt = (sample: MenuReading['sample'], onTilt: MenuReaderInput['onTilt']): void => {
  if (!onTilt) return;
  const tilt = stickTilt(sample);
  if (tilt !== 0) onTilt(tilt);
};

export { tellTilt };
