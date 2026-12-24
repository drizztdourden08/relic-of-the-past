/* @layer renderer-app @kind logic */
import { PLACE_STEP_PX } from './drop-contact.constants';

const placeSteps = (from: number, to: number): number[] =>
  Array.from({ length: Math.floor((to - from) / PLACE_STEP_PX) + 1 }, (_unused, index) => from + index * PLACE_STEP_PX);

export { placeSteps };
