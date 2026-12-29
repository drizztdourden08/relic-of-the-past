/* @layer bridge-wasm @kind logic */
import { toneAt } from './tone-at';
import { toneBrightness } from './tone-brightness';
import type { WaterPicture, WaterTones } from './world-map-water.type';

const lightPixels = ({ colours, water }: WaterPicture, { deep, light }: WaterTones): Uint8Array => {
  const middle = (toneBrightness(deep) + toneBrightness(light)) / 2;
  return water.map((isWater, at) => (isWater && toneBrightness(toneAt(colours, at)) > middle ? 1 : 0));
};

export { lightPixels };
