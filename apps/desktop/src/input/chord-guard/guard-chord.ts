/* @layer renderer-lib @kind logic */
import type { ModernBindings, SlotIndex } from '@rotp/game-data';
import { sameControl } from '@rotp/input-mapping';
import type { FunctionMask } from '@rotp/input-mapping';
import { CHORD_WAIT_MS, TAP_MS } from './chord-guard.constants';
import { chordGuardState } from './chord-guard-state';

const shoulderSlots = ({ core, slots }: ModernBindings, pressed: readonly SlotIndex[]): SlotIndex[] => slots
  .filter(({ index, binding }) => pressed.includes(index) && (sameControl(binding, core.prevScreen) || sameControl(binding, core.nextScreen)))
  .map(({ index }) => index);

const guardChord = (pressed: FunctionMask, bindings: ModernBindings): FunctionMask => {
  const state = chordGuardState;
  const at = performance.now();
  if (at > state.until) return pressed;
  const { prevScreen: isLeft, nextScreen: isRight } = pressed.menu;
  if (!isLeft && !isRight) {
    if (state.since !== null && !state.isSpent) state.tapUntil = at + TAP_MS;
    state.since = null;
    state.isChord = false;
    state.isSpent = false;
    return at < state.tapUntil ? { ...pressed, slots: [...pressed.slots, ...state.slots] } : pressed;
  }
  state.since ??= at;
  const isChord = isLeft && isRight;
  const isPassed = !isChord && !state.isChord && at - state.since >= CHORD_WAIT_MS;
  state.isChord = !isPassed && (state.isChord || isChord);
  state.isSpent ||= isChord || isPassed;
  if (isPassed) return pressed;
  const held = shoulderSlots(bindings, pressed.slots);
  state.slots = held;
  return { ...pressed, slots: pressed.slots.filter((slot) => !held.includes(slot)) };
};

export { guardChord };
