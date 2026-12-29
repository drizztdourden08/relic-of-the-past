/* @layer bridge-wasm @kind logic */
import { MOST_REACH, SEEN_STEP } from './world-map-water.constants';
import type { WaterPicture, WaterTone, WaterTones } from './world-map-water.type';

const brightness = ([red, green, blue]: WaterTone): number => red + green + blue;

const toneAt = (colours: Uint8ClampedArray, at: number): WaterTone =>
  [colours[at * 4] ?? 0, colours[at * 4 + 1] ?? 0, colours[at * 4 + 2] ?? 0];

const waterTones = ({ colours, water }: WaterPicture): WaterTones | null => {
  const tones = [...water.keys()].filter((at) => water[at]).map((at) => toneAt(colours, at)).sort((a, b) => brightness(a) - brightness(b));
  const [deep, light] = [tones[0], tones.at(-1)];
  return deep && light ? { deep, light } : null;
};

const toneReach = ({ deep, light }: WaterTones): number =>
  Math.min(MOST_REACH, Math.max(1, SEEN_STEP / Math.max(1, brightness(light) - brightness(deep))));

const lightPixels = ({ colours, water }: WaterPicture, { deep, light }: WaterTones): Uint8Array => {
  const middle = (brightness(deep) + brightness(light)) / 2;
  return water.map((isWater, at) => (isWater && brightness(toneAt(colours, at)) > middle ? 1 : 0));
};

export { lightPixels, toneReach, waterTones };
