/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { mistFrag } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { drawMist } from '../weather-renderer';
import { worldOf } from './world-of';

const makeMistAir: MakePass<AirPass> = (gl, quad) => {
  const pass = createPass(gl, quad, mistFrag(true));
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => weatherNow.at(time).mist > 0,
    draw: (inputs) => {
      const { time, view, strength, mask, lit } = inputs;
      weatherNow.markLit(time, strength);
      drawMist(pass, weatherNow.at(time), { gl, world: worldOf(inputs), size: view, share: strength, mask, lit });
    },
    dispose: pass.dispose,
  };
};

export { makeMistAir };
