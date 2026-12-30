/* @layer bridge-wasm @kind logic */
import { weatherSeconds } from '../weather-now';
import type { WeatherState } from '../weather-now';
import type { AirFrame } from './weather-renderer.type';

const rainVectors = ({ time, rain, open, wind }: WeatherState, { world, size, drawnBox, goesOn, shores = [] }: AirFrame) => ({
  box: [0, 0, size.width, size.height] as const,
  floats: { u_time: weatherSeconds(time), u_rain: rain, u_open: open, u_goesOn: goesOn ? 1 : 0, u_shores: shores.length },
  vectors: { u_frame: [size.width, size.height], u_world: world, u_push: wind.push, u_drift: wind.drift, u_drawn: drawnBox },
});

export { rainVectors };
