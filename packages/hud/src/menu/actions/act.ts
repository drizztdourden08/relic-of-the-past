/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { findAddress, withFocus } from '../cursor';
import { pathTo, stepPage, visit } from '../pages';
import { assign } from './assign';
import { endAssigning } from './end-assigning';
import { leave } from './leave';
import { pick } from './pick';
import { stay } from './stay';
import { stepSort } from './step-sort';
import { unassign } from './unassign';
import { use } from './use';
import { wear } from './wear';
import type { HudAction } from '../../types/hud-interact';
import type { HudMenuStep, HudPlainEffect } from '../menu-event.type';
import type { PressCandidate, PressStep } from '../moment.type';

type ActionOf<K extends HudAction['do']> = Extract<HudAction, { do: K }>;

type Handlers = { [K in HudAction['do']]: (action: ActionOf<K>, step: PressStep, from: PressCandidate) => HudMenuStep };

const plain = ({ do: effect }: { do: HudPlainEffect }, { moment }: PressStep): HudMenuStep => (
  { state: moment.state, effect: { do: effect } }
);

const HANDLERS: Handlers = {
  page: ({ to }, { moment }) => {
    const path = pathTo(moment.menu.pages, to, moment.numbers);
    return stay(path ? visit(moment, path) : moment.state);
  },
  'step-page': (action, { moment }, { level }) => stay(stepPage(moment, action, level)),
  focus: ({ to }, { moment, view }) => stay(withFocus(moment.state, findAddress(to, view))),
  pick: (_action, { moment }) => pick(moment),
  assign: ({ slot }, step, { scope }) => assign(step, slot === undefined ? step.slot : resolveValue(slot, scope.numbers)),
  unassign: (_action, { moment }) => unassign(moment),
  'stop-assigning': (_action, step) => stay(endAssigning(step)),
  wear: (_action, { moment }) => wear(moment),
  use: (_action, { moment }) => use(moment),
  'step-sort': ({ list }, { moment }) => stay(stepSort(moment, list)),
  save: plain,
  'save-quit': plain,
  options: ({ to }, { moment }) => ({ state: moment.state, effect: { do: 'options', to } }),
  close: (_action, { moment }) => leave(moment.state),
};

const act = (step: PressStep, from: PressCandidate): HudMenuStep => {
  const { act: action } = from.press;
  const handler = HANDLERS[action.do] as (one: HudAction, step: PressStep, from: PressCandidate) => HudMenuStep;
  return handler(action, step, from);
};

export { act };
