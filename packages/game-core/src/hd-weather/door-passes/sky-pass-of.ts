/* @layer bridge-wasm @kind logic */
import type { MakePass, SkyPass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { weatherNow } from '../weather-now';
import { rainVectors } from '../weather-renderer';
import { airOf } from './air-of';
import type { SkyPlan } from './door-passes.type';

const skyPassOf = ({ frag, isShown, extrasOf, flash }: SkyPlan): MakePass<SkyPass> => (gl, quad) => {
  const pass = createPass(gl, quad, frag);
  if (!pass) return null;
  return {
    flash,
    isNeeded: ({ time }) => isShown(weatherNow.at(time)),
    draw: (inputs, target) => {
      const state = weatherNow.at(inputs.time), extras = extrasOf(state);
      const { box, floats, vectors } = rainVectors(state, airOf(inputs));
      weatherNow.markLit(inputs.time, inputs.strength);
      pass.run({ target, box, textures: {}, floats: { ...floats, ...extras.floats }, vectors: { ...vectors, ...extras.vectors } });
    },
    dispose: pass.dispose,
  };
};

export { skyPassOf };
