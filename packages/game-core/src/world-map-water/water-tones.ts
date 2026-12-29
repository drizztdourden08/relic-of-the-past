/* @layer bridge-wasm @kind logic */
import { toneAt } from './tone-at';
import { toneBrightness } from './tone-brightness';
import type { WaterPicture, WaterTones } from './world-map-water.type';

const waterTones = ({ colours, water }: WaterPicture): WaterTones | null => {
  const tones = [...water.keys()].filter((at) => water[at]).map((at) => toneAt(colours, at))
    .sort((a, b) => toneBrightness(a) - toneBrightness(b));
  const [deep, light] = [tones[0], tones.at(-1)];
  return deep && light ? { deep, light } : null;
};

export { waterTones };
