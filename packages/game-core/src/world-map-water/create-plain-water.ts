/* @layer bridge-wasm @kind logic */
import { createWaterMotion } from './create-water-motion';
import { FULL_STEP, TICKS_PER_SECOND } from './world-map-water.constants';
import type { WaterPicture } from './world-map-water.type';

const createPlainWater = (picture: WaterPicture): ((time: number) => ImageData) | null => {
  const motion = createWaterMotion(picture);
  if (!motion) return null;
  const { size, tones: { deep, light } } = motion;
  const image = new ImageData(new Uint8ClampedArray(picture.colours), size, size);
  return (time) => {
    motion.levelsAt(Math.floor(time * TICKS_PER_SECOND)).forEach((level, at) => {
      if (level === 0) return;
      const part = (level - 1) / FULL_STEP;
      deep.forEach((tone, channel) => { image.data[at * 4 + channel] = tone + ((light[channel] ?? tone) - tone) * part; });
    });
    return image;
  };
};

export { createPlainWater };
