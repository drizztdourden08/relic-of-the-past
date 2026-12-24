/* @layer shared-hud @kind logic */
import { QUICK_STEPS } from './quick.constants';
import { findQuickEntry } from './find-quick-entry';
import { quickMoment } from './quick-moment';
import { quickStateAt } from './quick-state-at';
import type { HudMenuPress } from '../../types/hud-interact';
import type { ReduceQuick } from '../menu-engine.type';
import type { HudQuickStep } from '../menu-event.type';
import type { HudQuickState } from '../menu-state.type';
import type { HudQuickSource } from '../menu-view.type';

const stepped = (state: HudQuickState, on: HudMenuPress, source: HudQuickSource): HudQuickState => {
  const by = QUICK_STEPS[on];
  if (on === 'pause') return { ...state, open: false };
  if (by === undefined) return state;
  const { entries, held } = quickMoment(state, source);
  const at = held ? entries.indexOf(held) : 0;
  return quickStateAt(entries[(at + by + entries.length) % entries.length], state.open);
};

const released = (state: HudQuickState, source: HudQuickSource): HudQuickStep => {
  const { held } = quickMoment(state, source);
  const { onRelease } = source.quick;
  const closed = quickStateAt(held, false);
  if (!held || onRelease === 'nothing') return { state: closed, effect: null };
  const { list, entry } = held;
  const effect = entry.numbers.owned === 0 ? 'refused' : onRelease;
  return { state: closed, effect: { do: effect, list, entry: entry.id } };
};

const reduceQuick: ReduceQuick = (state, event, source) => {
  if (!state.open) return { state, effect: null };
  if (event.kind === 'release') return released(state, source);
  if (event.kind === 'closed') return { state: { ...state, open: false }, effect: null };
  if (event.kind === 'press') return { state: stepped(state, event.on, source), effect: null };
  const pointed = findQuickEntry(quickMoment(state, source).entries, event);
  return { state: pointed ? quickStateAt(pointed, state.open) : state, effect: null };
};

export { reduceQuick };
