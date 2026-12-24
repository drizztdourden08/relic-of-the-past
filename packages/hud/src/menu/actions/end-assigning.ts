/* @layer shared-hud @kind logic */
import { withFocus } from '../cursor';
import type { HudMenuState } from '../menu-state.type';
import type { PressStep } from '../moment.type';

const endAssigning = ({ moment: { state } }: PressStep): HudMenuState => (
  state.picked ? { ...withFocus(state, state.picked.home), picked: null } : state
);

export { endAssigning };
