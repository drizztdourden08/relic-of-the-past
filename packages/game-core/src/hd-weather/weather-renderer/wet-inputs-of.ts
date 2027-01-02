/* @layer bridge-wasm @kind logic */
import { footDrops } from '../puddles/foot-drops';
import { NO_DROPS } from '../puddles/puddles.constants';
import { LINK_FOOT } from '../mist/mist.constants';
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
  const drops = fill > 0 && state.area >= 0 ? footDrops(state.link[0] + LINK_FOOT.x, state.link[1] + LINK_FOOT.y) : NO_DROPS;
  const dampOf = (ground: 'soil' | 'other'): number => Math.max(story[ground] * dark, shower[ground] * wet);
  return {
    lists: found.lists, vectors: { ...found.vectors, u_footDrops: drops, u_damp: [dampOf('other'), dampOf('soil')] },
    floats: { u_wet: Math.max(dark, wet), u_pools: fill, u_drops: rain, u_wetTime: weatherSeconds(time) },
  };
};

export { wetInputsOf };
