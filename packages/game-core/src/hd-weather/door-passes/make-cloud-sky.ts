/* @layer bridge-wasm @kind logic */
import type { MakePass, SkyPass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { CLOUD_SKY_FRAG } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { cloudFloats, rainVectors } from '../weather-renderer';
import { worldOf } from './world-of';

const makeCloudSky: MakePass<SkyPass> = (gl, quad) => {
  const pass = createPass(gl, quad, CLOUD_SKY_FRAG);
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => weatherNow.at(time).clouds > 0,
    draw: (inputs, target) => {
      const state = weatherNow.at(inputs.time);
      const { box, floats, vectors } = rainVectors(state, worldOf(inputs), inputs.view);
      weatherNow.markLit(inputs.time, inputs.strength);
      pass.run({ target, box, textures: {}, floats: { ...floats, ...cloudFloats(state) }, vectors });
    },
    dispose: pass.dispose,
  };
};

export { makeCloudSky };
