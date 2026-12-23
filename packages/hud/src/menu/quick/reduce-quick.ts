/* @layer shared-hud @kind logic */
import { QUICK_STEPS } from './quick.constants';
import { quickMoment } from './quick-moment';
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
  const at = entries.findIndex(({ id }) => id === held?.id);
  return { ...state, entry: entries[(at + by + entries.length) % entries.length]?.id ?? null };
};

const released = (state: HudQuickState, source: HudQuickSource): HudQuickStep => {
  const { held } = quickMoment(state, source);
  const { onRelease, list } = source.quick;
  const closed = { open: false, entry: held?.id ?? null };
  if (!held || onRelease === 'nothing') return { state: closed, effect: null };
  const effect = held.numbers.owned === 0 ? 'refused' : onRelease;
  return { state: closed, effect: { do: effect, list: list.from, entry: held.id } };
};

const reduceQuick: ReduceQuick = (state, event, source) => {
  if (!state.open) return { state, effect: null };
  if (event.kind === 'release') return released(state, source);
  if (event.kind === 'closed') return { state: { ...state, open: false }, effect: null };
  if (event.kind === 'press') return { state: stepped(state, event.on, source), effect: null };
  const known = quickMoment(state, source).entries.some(({ id }) => id === event.entry);
  return { state: known ? { ...state, entry: event.entry } : state, effect: null };
};

export { reduceQuick };
