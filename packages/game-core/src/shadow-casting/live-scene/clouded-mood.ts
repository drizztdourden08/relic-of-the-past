/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { between, blendColor } from '../day-cycle';
import { CLOUDED } from './live-scene.constants';

const cloudedMood = (mood: ShadowMood, gloom: number): ShadowMood => {
  if (gloom <= 0) return mood;
  const { sun, colors, air } = mood, left = 1 - gloom, lost = sun.strength * CLOUDED.sun * gloom;
  return {
    ...mood,
    sun: { ...sun, strength: sun.strength - lost },
    colors: {
      ...colors, shadeStrength: colors.shadeStrength + lost * CLOUDED.spread, shade: blendColor(colors.shade, CLOUDED.color, gloom * CLOUDED.tint),
      saturation: colors.saturation * between(1, CLOUDED.saturation, gloom),
    },
    air: { ...air, shafts: air.shafts * left, sparkle: air.sparkle * left, dust: air.dust * left },
  };
};

export { cloudedMood };
