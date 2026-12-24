/* @layer shared-hud @kind logic */
import { withFocus } from '../cursor';
import { locate } from '../moment';
import type { HudMenuState } from '../menu-state.type';
import type { PressStep } from '../moment.type';

const endAssigning = ({ moment, view }: PressStep): HudMenuState => {
  const { state } = moment;
  const { picked } = state;
  if (!picked) return state;
  const home = view.focusables.find(({ id }) => {
    const place = locate(id, moment);
    return place?.list === picked.list && place.entry?.id === picked.entry;
  });
  return { ...withFocus(state, home?.id ?? null), picked: null };
};

export { endAssigning };
