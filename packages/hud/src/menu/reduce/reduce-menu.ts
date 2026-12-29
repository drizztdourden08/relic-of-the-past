/* @layer shared-hud @kind logic */
import { act, leave, stay } from '../actions';
import { withFocus } from '../cursor';
import { holds } from '../holds';
import { momentOf } from '../moment';
import { pathTo, visit } from '../pages';
import { reducePress } from './reduce-press';
import type { ReduceMenu } from '../menu-engine.type';
import type { HudMenuEvent, HudMenuStep } from '../menu-event.type';
import type { HudMenuState } from '../menu-state.type';
import type { HudMenuView } from '../menu-view.type';

const pointAt = (held: HudMenuState, { at }: Extract<HudMenuEvent, { kind: 'point' }>, view: HudMenuView): HudMenuState => {
  if (view.focusables.some(({ id }) => id === at)) return withFocus(held, at);
  const beyond = view.elsewhere?.find(({ id }) => id === at);
  return beyond ? withFocus({ ...held, panel: beyond.panel }, at) : held;
};

const turnTo = (held: HudMenuState, { to }: Extract<HudMenuEvent, { kind: 'page' }>, view: HudMenuView): HudMenuState => {
  const moment = momentOf(held, view);
  const path = held.picked ? null : pathTo(view.menu.pages, to, moment.numbers);
  return path ? visit(moment, path) : held;
};

const actAtOnce = (held: HudMenuState, { press }: Extract<HudMenuEvent, { kind: 'act' }>, view: HudMenuView): HudMenuStep => {
  const moment = momentOf(held, view);
  if (!holds(press.when, moment.scope.numbers)) return stay(held);
  return act({ moment, view, on: press.on, slot: 0 }, { press, level: 0, scope: moment.scope });
};

const reduceMenu: ReduceMenu = (state, event, view) => {
  if (!state.open) return stay(state);
  const held = withFocus(view.panel === undefined ? state : { ...state, panel: view.panel }, view.focused);
  if (event.kind === 'closed') return stay(leave(held).state);
  if (event.kind === 'point') return stay(pointAt(held, event, view));
  if (event.kind === 'page') return stay(turnTo(held, event, view));
  if (event.kind === 'act') return actAtOnce(held, event, view);
  return reducePress({ moment: momentOf(held, view), view, on: event.on, slot: event.slot ?? 0 });
};

export { reduceMenu };
