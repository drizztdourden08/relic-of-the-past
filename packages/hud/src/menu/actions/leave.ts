/* @layer shared-hud @kind logic */
import type { HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';

const leave = (state: HudMenuState): HudMenuStep => ({
  state: { ...state, open: false, picked: null }, effect: { do: 'close' },
});

export { leave };
