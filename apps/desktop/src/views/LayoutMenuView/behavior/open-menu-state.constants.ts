/* @layer renderer-hud @kind constants */
import type { HudMenuState } from '@rotp/hud';

const EMPTY_STATE: HudMenuState = {
  open: true, path: [], focus: {}, visited: {}, picked: null, panels: [], panel: null, sorts: {}, orders: {},
};

export { EMPTY_STATE };
