/* @layer bridge-wasm @kind logic */
import { weatherNow } from '../weather-now';

const wetFloats = (time: number): Record<string, number> => ({ u_wet: weatherNow.at(time).rain });

export { wetFloats };
