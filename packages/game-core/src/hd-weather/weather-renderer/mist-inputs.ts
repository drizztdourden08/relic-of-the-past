/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { DARK_WORLD_MIST, MIST_COLOR } from './weather-renderer.constants';

const mistInputs = ({ mist, isDarkWorld }: WeatherState) => ({
  floats: { u_mist: mist }, vectors: { u_mistColor: isDarkWorld ? DARK_WORLD_MIST : MIST_COLOR },
});

export { mistInputs };
