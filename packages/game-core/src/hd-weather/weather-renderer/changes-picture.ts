/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';

const changesPicture = ({ rain, mist, canopy }: WeatherState): boolean => rain + mist + canopy > 0;

export { changesPicture };
