/* @layer bridge-wasm @kind logic */
import { puddleFootsteps } from '../puddles/puddle-footsteps';
import { puddles } from '../puddles';
import type { WeatherState } from '../weather-now';
import { weatherSeconds } from '../weather-now';
import { DAMP } from './weather-renderer.constants';
import type { WetInputs } from './weather-renderer.type';

const wetInputsOf = (state: WeatherState): WetInputs => {
  const { wet, pools, rain, soaks, time } = state, dark = state.dark * soaks, found = puddles.of(state), { story, shower } = DAMP;
  const fill = pools * found.grown;
  puddleFootsteps(found, state.area < 0 ? 0 : fill, state.link);
  const dampOf = (ground: 'soil' | 'other'): number => Math.max(story[ground] * dark, shower[ground] * wet);
  return {
    lists: found.lists, vectors: { ...found.vectors, u_damp: [dampOf('other'), dampOf('soil')] },
    floats: { u_wet: Math.max(dark, wet), u_pools: fill, u_drops: rain, u_wetTime: weatherSeconds(time) },
  };
};

export { wetInputsOf };
