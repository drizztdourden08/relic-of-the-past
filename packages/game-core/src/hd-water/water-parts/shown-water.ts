/* @layer bridge-wasm @kind logic */
import type { ShownWater, WaterParts } from './water-parts.type';

const shownWater = ({ open, pools, falls, wake, splashes }: WaterParts, isRoom: boolean): ShownWater => {
  const hasStill = isRoom ? pools : open;
  return { hasStill, hasFalls: falls, hasWake: wake && hasStill, hasSplashes: splashes };
};

export { shownWater };
