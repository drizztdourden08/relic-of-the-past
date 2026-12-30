/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';

const changesPicture = ({ rain, gloom, wet, pools, mist, canopy, grove, flash }: WeatherState): boolean =>
  rain + gloom + wet + pools + mist + canopy + grove + flash.strength > 0;

export { changesPicture };
