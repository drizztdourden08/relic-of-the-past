/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import { PRESS_FRAG } from '../ground-shaders';
import { MOST_STEPS, PRESS_CELL_PX, PRESS_COLS, PRESS_MARGIN, PRESS_ROWS, STEP_MS } from './ground-sway.constants';
import type { Press } from './ground-sway.type';
import { pressLayer } from './press-layer';
import { pressLists } from './press-lists';

const createPress = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Press | null => {
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) return null;
  const pass = createPass(gl, quad, PRESS_FRAG), first = pressLayer(gl), second = pressLayer(gl);
  if (!pass || !first || !second) return null;
  const now = { front: first, back: second, time: 0, window: [0, 0] };
  return {
    step: ({ left, top, time, movers }) => {
      const steps = Math.min(MOST_STEPS, Math.max(0, Math.round((time - now.time) / STEP_MS))), lists = pressLists(movers);
      for (let at = 0; at < steps; at += 1) {
        const window = [Math.floor(left / PRESS_CELL_PX) - PRESS_MARGIN, Math.floor(top / PRESS_CELL_PX) - PRESS_MARGIN];
        pass.run({
          target: now.back, box: [0, 0, PRESS_COLS, PRESS_ROWS], textures: { u_from: now.front.texture }, lists,
          floats: { u_cell: PRESS_CELL_PX }, vectors: { u_window: window, u_before: now.window, u_cells: [PRESS_COLS, PRESS_ROWS] },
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

export { createPress };
