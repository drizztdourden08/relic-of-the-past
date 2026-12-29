/* @layer bridge-wasm @kind logic */
import type { WaterPicture, WaterTones } from './world-map-water.type';

type Tone = WaterTones['deep'];

const brightness = ([red, green, blue]: Tone): number => red + green + blue;

const toneAt = (colours: Uint8ClampedArray, at: number): Tone =>
  [colours[at * 4] ?? 0, colours[at * 4 + 1] ?? 0, colours[at * 4 + 2] ?? 0];

const waterTones = ({ colours, water }: WaterPicture): WaterTones | null => {
  const tones = [...water.keys()].filter((at) => water[at]).map((at) => toneAt(colours, at)).sort((a, b) => brightness(a) - brightness(b));
  const [deep, light] = [tones[0], tones.at(-1)];
  return deep && light ? { deep, light } : null;
};

const lightPixels = ({ colours, water }: WaterPicture, { deep, light }: WaterTones): Uint8Array => {
  const middle = (brightness(deep) + brightness(light)) / 2;
  return water.map((isWater, at) => (isWater && brightness(toneAt(colours, at)) > middle ? 1 : 0));
};

export { lightPixels, waterTones };
