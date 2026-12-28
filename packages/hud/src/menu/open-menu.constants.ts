/* @layer shared-hud @kind constants */
import type { HudMenuState } from './menu-state.type';

const FRESH: HudMenuState = { open: true, path: [], focus: {}, visited: {}, picked: null, sorts: {}, orders: {} };

export { FRESH };
