/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../../hd-weather/weather-now/weather-now.type';
import { CALM_BLOW, CALM_WAVE_PX, EASE_PER_MS, GLOOM_SHARE, LONGEST_MS, STORM_WAVE_PX } from './ground-sway.constants';
import type { GroundWind } from './ground-sway.type';

const nextWind = ({ blow, travel, time: before }: GroundWind, { rain, gloom }: Pick<WeatherState, 'rain' | 'gloom'>, time: number): GroundWind => {
  const passed = Math.min(LONGEST_MS, Math.max(0, time - before)), storm = Math.max(rain, gloom * GLOOM_SHARE);
  const wanted = CALM_BLOW + (1 - CALM_BLOW) * storm, most = passed * EASE_PER_MS;
  const next = blow + Math.max(-most, Math.min(most, wanted - blow));
  return { blow: next, travel: travel + (CALM_WAVE_PX + (STORM_WAVE_PX - CALM_WAVE_PX) * next) * passed / 1000, time };
};

export { nextWind };
