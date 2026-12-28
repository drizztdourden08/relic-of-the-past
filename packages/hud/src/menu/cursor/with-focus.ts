/* @layer shared-hud @kind logic */
import { focusKey } from '../panels/focus-key';
import type { HudMenuState } from '../menu-state.type';

const withFocus = (state: HudMenuState, address: string | null): HudMenuState => {
  const key = focusKey(state);
  if (address === null || state.focus[key] === address) return state;
  return { ...state, focus: { ...state.focus, [key]: address } };
};

export { withFocus };
