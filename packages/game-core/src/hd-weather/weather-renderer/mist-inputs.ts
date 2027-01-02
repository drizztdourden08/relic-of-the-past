/* @layer bridge-wasm @kind logic */
import { feetList, trailList } from '../mist';
import type { Foot } from '../mist';
import type { WeatherState } from '../weather-now';
import { DARK_WORLD_MIST, MIST_COLOR, THICKNESS } from './weather-renderer.constants';

const thickness = ({ isDarkWorld, canopy }: WeatherState): number => {
  if (isDarkWorld) return THICKNESS.dark;
  return canopy > 0 ? THICKNESS.underCrowns : THICKNESS.light;
};

const mistInputs = (state: WeatherState, feet: readonly Foot[]) => {
  const { mist, isDarkWorld, trail } = state;
  return {
    floats: { u_mist: mist, u_thick: thickness(state) },
    vectors: { u_mistColor: isDarkWorld ? DARK_WORLD_MIST : MIST_COLOR },
    lists: { u_feet: feetList(feet), u_trail: trailList(trail) },
  };
};

export { mistInputs };
