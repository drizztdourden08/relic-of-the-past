/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';

const changesPicture = ({ rain, mist, canopy, grove, flash }: WeatherState): boolean => rain + mist + canopy + grove + flash.strength > 0;

export { changesPicture };
