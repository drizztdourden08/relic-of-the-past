/* @layer shared-hud @kind logic */
import { leave, stay } from '../actions';
import { withFocus } from '../cursor';
import { momentOf } from '../moment';
import { reducePress } from './reduce-press';
import type { ReduceMenu } from '../menu-engine.type';

const reduceMenu: ReduceMenu = (state, event, view) => {
  if (!state.open) return stay(state);
  const held = withFocus(state, view.focused);
  if (event.kind === 'closed') return stay(leave(held).state);
  if (event.kind === 'point') {
    return stay(view.focusables.some(({ id }) => id === event.at) ? withFocus(held, event.at) : held);
  }
  return reducePress({ moment: momentOf(held, view), view, on: event.on, slot: event.slot ?? 0 });
};

export { reduceMenu };
