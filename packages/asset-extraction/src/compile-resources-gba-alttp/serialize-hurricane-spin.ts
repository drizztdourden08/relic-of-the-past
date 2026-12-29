/* @layer shared-asset-extraction @kind logic */
import type { GbaHurricaneSpin } from '../sources/gba-alttp';

const serializeHurricaneSpin = (spin: GbaHurricaneSpin): number[] => [
  spin.climbLast,
  spin.chimeCount,
  spin.sparkleMask,
  spin.releaseAbove,
  spin.firstStep,
  spin.lastStep,
  spin.restartStep,
  spin.swordFrames,
  ...spin.magicCosts,
  ...spin.pushes,
  ...spin.speeds,
  ...spin.slowSpeeds,
];

export { serializeHurricaneSpin };
