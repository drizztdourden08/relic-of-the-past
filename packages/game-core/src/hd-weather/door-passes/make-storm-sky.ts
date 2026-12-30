/* @layer bridge-wasm @kind logic */
import type { MakePass, SkyPass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { STORM_SKY_FRAG } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { rainVectors } from '../weather-renderer';
import { FLASH_COLOR, FLASH_FROM, FLASH_STRENGTH, STORM_THROUGH } from './door-passes.constants';
import { worldOf } from './world-of';

const makeStormSky: MakePass<SkyPass> = (gl, quad) => {
  const pass = createPass(gl, quad, STORM_SKY_FRAG);
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => weatherNow.at(time).rain > 0,
    draw: (inputs, target) => {
      const state = weatherNow.at(inputs.time);
      const { box, floats, vectors } = rainVectors(state, worldOf(inputs), inputs.view);
      pass.run({ target, box, textures: {}, floats: { ...floats, u_dark: state.rain }, vectors: { ...vectors, u_through: STORM_THROUGH } });
    },
    flash: ({ time }) => {
      const { strength } = weatherNow.at(time).flash;
      return strength > 0 ? { ...FLASH_FROM, color: FLASH_COLOR, strength: strength * FLASH_STRENGTH } : null;
    },
    dispose: pass.dispose,
  };
};

export { makeStormSky };
