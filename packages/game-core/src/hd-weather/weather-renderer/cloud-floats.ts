/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';

const cloudFloats = ({ clouds, isDarkWorld }: WeatherState): Record<string, number> => ({ u_clouds: clouds, u_gloom: isDarkWorld ? 1 : 0 });

export { cloudFloats };
