/* @layer renderer-lib @kind logic */
import type { ModernBindings, SlotIndex } from '@rotp/game-data';
import { sameControl } from '@rotp/input-mapping';
import type { FunctionMask } from '@rotp/input-mapping';
import { CHORD_WAIT_MS, TAP_MS } from './chord-guard.constants';
import { chordGuardState } from './chord-guard-state';

const shoulderSlots = ({ core, slots }: ModernBindings, pressed: readonly SlotIndex[]): SlotIndex[] => slots
  .filter(({ index, binding }) => pressed.includes(index) && (sameControl(binding, core.prevScreen) || sameControl(binding, core.nextScreen)))
  .map(({ index }) => index);

const afterRelease = (pressed: FunctionMask, at: number): FunctionMask => {
  const state = chordGuardState;
  if (state.since !== null && !state.isSpent) state.tapUntil = at + TAP_MS;
  Object.assign(state, { since: null, isChord: false, isSpent: false });
  return at < state.tapUntil ? { ...pressed, slots: [...pressed.slots, ...state.slots] } : pressed;
};

const isAloneAndLong = (isBoth: boolean, at: number): boolean => {
  const state = chordGuardState;
  state.since ??= at;
  state.isChord ||= isBoth;
  const isPassed = !state.isChord && at - state.since >= CHORD_WAIT_MS;
  state.isSpent ||= state.isChord || isPassed;
  return isPassed;
};

const guardChord = (pressed: FunctionMask, bindings: ModernBindings): FunctionMask => {
  const at = performance.now();
  if (at > chordGuardState.until) return pressed;
  const { prevScreen: isLeft, nextScreen: isRight } = pressed.menu;
  if (!isLeft && !isRight) return afterRelease(pressed, at);
  if (isAloneAndLong(isLeft && isRight, at)) return pressed;
  const held = shoulderSlots(bindings, pressed.slots);
  chordGuardState.slots = held;
  return { ...pressed, slots: pressed.slots.filter((slot) => !held.includes(slot)) };
};

export { guardChord };
