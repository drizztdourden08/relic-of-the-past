/* @layer shared-hud @kind constants */
import type { HudMenuState } from './menu-state.type';

const FRESH_MENU: HudMenuState = {
  open: true, path: [], focus: {}, visited: {}, picked: null, panels: [], panel: null, sorts: {}, orders: {},
  choices: {},
};

export { FRESH_MENU };
