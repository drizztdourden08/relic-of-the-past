/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';

const changesPicture = ({ rain, mist, canopy, flash }: WeatherState): boolean => rain + mist + canopy + flash.strength > 0;

export { changesPicture };
