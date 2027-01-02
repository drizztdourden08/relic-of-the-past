/* @layer shared-hud @kind constants */
import { resolveValue } from '../../data/resolve-value';
import { findAddress, withFocus } from '../cursor';
import { pathTo, stepPage, visit } from '../pages';
import { closePanel, openPanel, stepPanel } from '../panels';
import { assign } from './assign';
import { carry } from './carry';
import { choose } from './choose';
import { endAssigning } from './end-assigning';
import { leave } from './leave';
import { letterUnder } from './letter-under';
import { nameKey } from './name-key';
import { openMap } from './open-map';
import { pick } from './pick';
import { place } from './place';
import { stay } from './stay';
import { stepChoice } from './step-choice';
import { stepSort } from './step-sort';
import { turn } from './turn';
import { unassign } from './unassign';
import { use } from './use';
import { wear } from './wear';
import type { HudMenuStep, HudPlainEffect } from '../menu-event.type';
import type { PressStep } from '../moment.type';
import type { Handlers } from './act.type';

const plain = (
  { do: effect, close = false }: { do: HudPlainEffect; close?: boolean }, { moment: { state } }: PressStep,
): HudMenuStep => ({ state: close ? leave(state).state : state, effect: { do: effect } });

const HANDLERS: Handlers = {
  page: ({ to }, { moment }) => {
    const path = pathTo(moment.menu.pages, to, moment.numbers);
    return stay(path ? visit(moment, path) : moment.state);
  },
  'step-page': (action, { moment }, { level }) => stay(stepPage(moment, action, level)),
  focus: ({ to }, { moment, view }) => stay(withFocus(moment.state, findAddress(to, view))),
  pick: (_action, { moment }) => pick(moment),
  carry: (_action, { moment }) => carry(moment),
  place: (_action, step) => place(step),
  assign: ({ slot, toggle }, step, { scope }) => (
    assign(step, slot === undefined ? step.slot : resolveValue(slot, scope.numbers), toggle)
  ),
  unassign: (_action, { moment }) => unassign(moment),
  'stop-assigning': (_action, step) => stay(endAssigning(step)),
  wear: (_action, { moment }) => wear(moment),
  use: (_action, { moment }) => use(moment),
  'step-sort': ({ list }, { moment }) => stay(stepSort(moment, list)),
  'step-choice': ({ choice, to }, { moment }, { scope }) => (
    stay(stepChoice(moment, choice, to === undefined ? undefined : resolveValue(to, scope.numbers)))
  ),
  'open-panel': ({ panel }, { moment }) => stay(openPanel(moment, panel)),
  'toggle-panel': ({ panel }, { moment }) => stay(
    moment.state.panels.some(({ id }) => id === panel) ? closePanel(moment, panel) : openPanel(moment, panel),
  ),
  'close-panel': ({ panel }, { moment }) => stay(closePanel(moment, panel)),
  'step-panel': ({ by }, { moment }) => stay(stepPanel(moment, by)),
  choose: (_action, { moment }) => choose(moment),
  turn: ({ by }, { moment }) => turn(moment, by),
  'show-map': (_action, step, from) => openMap(step, from, HANDLERS),
  'step-floor': ({ by }, { moment: { state } }) => ({ state, effect: { do: 'step-floor', by } }),
  'show-floor': (_action, { moment: { state, located } }) => (
    located?.entry ? { state, effect: { do: 'show-floor', floor: located.entry.id } } : stay(state)
  ),
  'step-zoom': ({ by }, { moment: { state } }) => ({ state, effect: { do: 'step-zoom', by } }),
  'set-pin': (_action, { moment: { state } }) => ({ state, effect: { do: 'set-pin' } }),
  'other-world': (_action, { moment: { state } }) => ({ state, effect: { do: 'other-world' } }),
  'step-landing': ({ by }, { moment: { state } }, { press: { on } }) => ({ state, effect: { do: 'step-landing', by, way: on } }),
  'landing-order': (_action, { moment: { state } }) => ({ state, effect: { do: 'landing-order' } }),
  fly: (_action, { moment: { state } }) => ({ state, effect: { do: 'fly' } }),
  'file-line': ({ line }, { moment: { state } }, { scope }) => (
    { state, effect: { do: 'file-line', line: resolveValue(line, scope.numbers) } }
  ),
  letter: (_action, { moment: { state, located } }) => letterUnder(state, located?.entry?.numbers),
  'name-key': ({ key }, { moment: { state, located } }) => nameKey(state, key ?? located?.entry?.id),
  save: plain,
  'save-quit': plain,
  options: ({ to }, { moment }) => ({ state: moment.state, effect: { do: 'options', to } }),
  close: (_action, { moment }) => leave(moment.state),
};

export { HANDLERS };
