/* @layer renderer-lib @kind constants */
import type { DpadArm } from '@rotp/input-mapping';

const OTHER_SIDE: Readonly<Record<DpadArm, DpadArm>> = {
  DPAD_UP: 'DPAD_DOWN', DPAD_DOWN: 'DPAD_UP', DPAD_LEFT: 'DPAD_RIGHT', DPAD_RIGHT: 'DPAD_LEFT',
};

const ARM_BITS: Readonly<Record<DpadArm, number>> = { DPAD_UP: 1, DPAD_DOWN: 2, DPAD_LEFT: 4, DPAD_RIGHT: 8 };

export { ARM_BITS, OTHER_SIDE };
