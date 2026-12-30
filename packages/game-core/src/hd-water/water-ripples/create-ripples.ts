/* @layer bridge-wasm @kind logic */
import { weatherSeconds } from '../../hd-weather/weather-now';
import { createPass } from '../../shadow-casting/gl-passes';
import { RIPPLE_FRAG } from '../water-shaders';
import { rippleLayer } from './ripple-layer';
import { CELL_PX, LONGEST_SLICE_MS, MARGIN_CELLS, MOST_STEPS, RIPPLE_COLS, RIPPLE_ROWS, STEP_MS } from './water-ripples.constants';
import type { Ripples } from './water-ripples.type';

const createRipples = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Ripples | null => {
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const pass = createPass(gl, quad, RIPPLE_FRAG), first = rippleLayer(gl), second = rippleLayer(gl);
  if (!pass || !first || !second) return null;
  const now = { front: first, back: second, time: 0, window: [0, 0] };
  return {
    step: ({ left, top, time, home, field, pushes, wakes, ways, rain }) => {
      const steps = Math.min(MOST_STEPS, Math.max(0, Math.round((time - now.time) / STEP_MS)));
      const slice = Math.min(LONGEST_SLICE_MS, (time - now.time) / Math.max(1, steps));
      for (let at = 0; at < steps; at += 1) {
        const window = [Math.floor(left / CELL_PX) - MARGIN_CELLS, Math.floor(top / CELL_PX) - MARGIN_CELLS];
        pass.run({
          target: now.back, box: [0, 0, RIPPLE_COLS, RIPPLE_ROWS], textures: { u_from: now.front.texture, u_field: field.layer.texture },
          floats: { u_pushes: at === 0 ? 1 : 0 }, lists: { u_push: pushes, u_wakes: wakes, u_ways: ways },
          vectors: {
            u_window: window, u_before: now.window, u_home: home, u_size: [field.width, field.height],
            u_rain: [rain, weatherSeconds(time - (steps - 1 - at) * slice), slice / 1000],
          },
        });
        Object.assign(now, { front: now.back, back: now.front, window });
      }
      if (steps > 0 || time < now.time) now.time = time;
      return now.front.texture;
    },
    dispose: () => {
      pass.dispose();
      for (const { framebuffer, texture } of [first, second]) {
        gl.deleteFramebuffer(framebuffer);
        gl.deleteTexture(texture);
      }
    },
  };
};

export { createRipples };
