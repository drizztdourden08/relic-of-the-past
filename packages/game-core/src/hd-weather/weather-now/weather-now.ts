/* @layer bridge-wasm @kind logic */
import { createWeatherNow } from './create-weather-now';

const weatherNow = createWeatherNow();

export { weatherNow };
