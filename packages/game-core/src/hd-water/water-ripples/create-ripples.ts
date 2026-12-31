/* @layer bridge-wasm @kind logic */
import { weatherSeconds } from '../../hd-weather/weather-now';
import { createRunningField } from '../../shadow-casting/gl-passes';
import { RIPPLE_FRAG } from '../water-shaders';
import { LONGEST_SLICE_MS, RIPPLE_SIZE } from './water-ripples.constants';
import type { Ripples } from './water-ripples.type';

const createRipples = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Ripples | null => {
  const running = createRunningField(gl, quad, RIPPLE_FRAG, RIPPLE_SIZE);
  if (!running) return null;
  return {
    step: ({ left, top, time, home, field, pushes, wakes, ways, rain }) => running.step({ left, top, time }, ({ at, steps, passed, from, window, before }) => {
      const slice = Math.min(LONGEST_SLICE_MS, passed / Math.max(1, steps));
      return {
        textures: { u_from: from, u_field: field.layer.texture }, floats: { u_pushes: at === 0 ? 1 : 0 }, lists: { u_push: pushes, u_wakes: wakes, u_ways: ways },
        vectors: {
          u_window: window, u_before: before, u_home: home, u_size: [field.width, field.height],
          u_rain: [rain, weatherSeconds(time - (steps - 1 - at) * slice), slice / 1000],
        },
      };
    }),
    dispose: running.dispose,
  };
};

export { createRipples };
