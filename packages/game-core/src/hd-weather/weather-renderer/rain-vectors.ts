/* @layer bridge-wasm @kind logic */
import type { WeatherState } from '../weather-now';
import { TIME_ROUND_MS } from './weather-renderer.constants';

const rainVectors = ({ time, rain, open, wind }: WeatherState, world: readonly [x: number, y: number], size: { width: number; height: number }) => ({
  box: [0, 0, size.width, size.height] as const,
  floats: { u_time: (time % TIME_ROUND_MS) / 1000, u_rain: rain, u_open: open },
  vectors: { u_frame: [size.width, size.height], u_world: world, u_push: wind.push, u_drift: wind.drift },
});

export { rainVectors };
