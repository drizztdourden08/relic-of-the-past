/* @layer bridge-wasm @kind logic */
import { weatherSeconds } from '../weather-now';
import type { WeatherState } from '../weather-now';

const rainVectors = ({ time, rain, open, wind }: WeatherState, world: readonly [x: number, y: number], size: { width: number; height: number }) => ({
  box: [0, 0, size.width, size.height] as const,
  floats: { u_time: weatherSeconds(time), u_rain: rain, u_open: open },
  vectors: { u_frame: [size.width, size.height], u_world: world, u_push: wind.push, u_drift: wind.drift },
});

export { rainVectors };
