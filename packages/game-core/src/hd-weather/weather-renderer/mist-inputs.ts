/* @layer bridge-wasm @kind logic */
import { feetList, trailList } from '../mist';
import type { Foot } from '../mist';
import type { WeatherState } from '../weather-now';
import { DARK_WORLD_MIST, MIST_COLOR, THICKNESS } from './weather-renderer.constants';

const mistInputs = ({ mist, isDarkWorld, trail }: WeatherState, feet: readonly Foot[]) => ({
  floats: { u_mist: mist, u_thick: isDarkWorld ? THICKNESS.dark : THICKNESS.light },
  vectors: { u_mistColor: isDarkWorld ? DARK_WORLD_MIST : MIST_COLOR },
  lists: { u_feet: feetList(feet), u_trail: trailList(trail) },
});

export { mistInputs };
