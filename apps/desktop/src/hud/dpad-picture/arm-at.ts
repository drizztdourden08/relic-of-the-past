/* @layer renderer-lib @kind logic */
import type { DpadArm } from '@rotp/input-mapping';

const armAt = (x: number, y: number): DpadArm => {
  if (Math.abs(x) > Math.abs(y)) return x < 0 ? 'DPAD_LEFT' : 'DPAD_RIGHT';
  return y < 0 ? 'DPAD_UP' : 'DPAD_DOWN';
};

export { armAt };
