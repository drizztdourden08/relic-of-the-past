/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { nightShare } from '../day-cycle';
import { RAIN_LIFT } from './live-scene.constants';

const liftInRain = (mood: ShadowMood, hour: number): ShadowMood => ({
  ...mood, colors: { ...mood.colors, exposure: mood.colors.exposure * (1 + RAIN_LIFT * (1 - nightShare(hour))) },
});

export { liftInRain };
