/* @layer shared-hud @kind logic */
import { pathKey } from '../pages';
import type { HudMenuState } from '../menu-state.type';

const withFocus = (state: HudMenuState, address: string | null): HudMenuState => {
  const key = pathKey(state.path);
  if (address === null || state.focus[key] === address) return state;
  return { ...state, focus: { ...state.focus, [key]: address } };
};

export { withFocus };
