/* @layer bridge-wasm @kind logic */
import type { MakePass, SkyPass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { CANOPY_SKY_FRAG } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { rainVectors } from '../weather-renderer';
import { worldOf } from './world-of';

const makeCanopySky: MakePass<SkyPass> = (gl, quad) => {
  const pass = createPass(gl, quad, CANOPY_SKY_FRAG);
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => weatherNow.at(time).canopy > 0,
    draw: (inputs, target) => {
      const state = weatherNow.at(inputs.time);
      const { box, floats, vectors } = rainVectors(state, worldOf(inputs), inputs.view);
      weatherNow.markLit(inputs.time, inputs.strength);
      pass.run({ target, box, textures: {}, floats: { ...floats, u_canopy: state.canopy }, vectors });
    },
    dispose: pass.dispose,
  };
};

export { makeCanopySky };
