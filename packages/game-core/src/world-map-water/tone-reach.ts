/* @layer bridge-wasm @kind logic */
import { toneBrightness } from './tone-brightness';
import { MOST_REACH, SEEN_STEP } from './world-map-water.constants';
import type { WaterTones } from './world-map-water.type';

const toneReach = ({ deep, light }: WaterTones): number =>
  Math.min(MOST_REACH, Math.max(1, SEEN_STEP / Math.max(1, toneBrightness(light) - toneBrightness(deep))));

export { toneReach };
