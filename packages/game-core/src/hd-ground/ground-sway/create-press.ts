/* @layer bridge-wasm @kind logic */
import { createRunningField } from '../../shadow-casting/gl-passes';
import { PRESS_FRAG } from '../ground-shaders';
import { PRESS_CELL_PX, PRESS_COLS, PRESS_MARGIN, PRESS_ROWS } from './ground-sway.constants';
import type { Press } from './ground-sway.type';
import { pressLists } from './press-lists';

const PRESS_SIZE = { cols: PRESS_COLS, rows: PRESS_ROWS, cellPx: PRESS_CELL_PX, margin: PRESS_MARGIN } as const;

const createPress = (gl: WebGL2RenderingContext, quad: WebGLBuffer): Press | null => {
  const field = createRunningField(gl, quad, PRESS_FRAG, PRESS_SIZE);
  if (!field) return null;
  return {
    step: ({ movers, ...moment }) => {
      const lists = pressLists(movers);
      return field.step(moment, ({ from, window, before }) => ({
        textures: { u_from: from }, lists, floats: { u_cell: PRESS_CELL_PX }, vectors: { u_window: window, u_before: before, u_cells: [PRESS_COLS, PRESS_ROWS] },
      }));
    },
    dispose: field.dispose,
  };
};

export { createPress };
