/* @layer shared-hud @kind logic */
import { leave, stay } from '../actions';
import { withFocus } from '../cursor';
import { momentOf } from '../moment';
import { reducePress } from './reduce-press';
import type { ReduceMenu } from '../menu-engine.type';

const reduceMenu: ReduceMenu = (state, event, view) => {
  if (!state.open) return stay(state);
  const held = withFocus(view.panel === undefined ? state : { ...state, panel: view.panel }, view.focused);
  if (event.kind === 'closed') return stay(leave(held).state);
  if (event.kind === 'point') {
    if (view.focusables.some(({ id }) => id === event.at)) return stay(withFocus(held, event.at));
    const beyond = view.elsewhere?.find(({ id }) => id === event.at);
    return stay(beyond ? withFocus({ ...held, panel: beyond.panel }, event.at) : held);
  }
  return reducePress({ moment: momentOf(held, view), view, on: event.on, slot: event.slot ?? 0 });
};

export { reduceMenu };
