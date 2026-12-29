/* @layer renderer-lib @kind logic */
import { DPAD_ARMS } from '@rotp/input-mapping';
import type { DpadArm } from '@rotp/input-mapping';
import { ARM_BITS } from './dpad-picture.constants';

const heldArms = (bits: number): ReadonlySet<DpadArm> => new Set(DPAD_ARMS.filter((arm) => (bits & ARM_BITS[arm]) !== 0));

export { heldArms };
