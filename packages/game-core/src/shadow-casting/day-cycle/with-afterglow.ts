/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { blendColor } from './blend-color';
import { AFTERGLOW } from './day-cycle.constants';
import type { SkyPlace } from './day-cycle.type';

const withAfterglow = (mood: ShadowMood, { direction, rayDirection, elevation, share }: SkyPlace): ShadowMood => {
  const { sun, colors } = mood;
  const left = sun.strength * (1 - share) * AFTERGLOW, sky = colors.shadeStrength + left;
  return {
    ...mood, sun: { ...sun, direction, rayDirection, elevation, strength: sun.strength * share },
    colors: { ...colors, shadeStrength: sky, shade: blendColor(colors.shade, sun.color, sky > 0 ? left / sky : 0) },
  };
};

export { withAfterglow };
