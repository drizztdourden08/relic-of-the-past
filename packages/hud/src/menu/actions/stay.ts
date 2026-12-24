/* @layer shared-hud @kind logic */
import type { HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';

const stay = (state: HudMenuState): HudMenuStep => ({ state, effect: null });

export { stay };
