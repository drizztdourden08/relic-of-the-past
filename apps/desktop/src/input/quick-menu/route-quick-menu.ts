/* @layer renderer-lib @kind logic */
import { holdUntilRelease, isBindingDown, quickMenuBinding, schemeRuntime } from '@rotp/input-mapping';
import { PICK_STICK, QUICK_STEPS } from './quick-menu.constants';
import { quickMenuState } from './quick-menu-state';
import type { InputBinding } from '@rotp/game-data';
import type { QuickMenuFrame, QuickMenuListener, QuickMenuPlay, QuickStep } from './quick-menu.type';

const stepsDown = ({ sample, bindings }: QuickMenuFrame, withMoves: boolean): QuickStep[] =>
  QUICK_STEPS.filter(step =>
    isBindingDown(PICK_STICK[step], sample) || (withMoves && isBindingDown(bindings.core[step], sample)));

const openedNow = (down: boolean, listener: QuickMenuListener): boolean =>
  down && !quickMenuState.wasDown && listener.onOpen();

const routeOpen = (frame: QuickMenuFrame, listener: QuickMenuListener, held: InputBinding): QuickMenuPlay => {
  const walks = listener.walks && held.type !== 'keyboard';
  if (!isBindingDown(held, frame.sample)) {
    quickMenuState.open = false;
    holdUntilRelease(walks);
    listener.onRelease();
    return walks ? 'walk' : 'held';
  }
  const steps = stepsDown(frame, !walks);
  for (const step of steps) if (!quickMenuState.steps.includes(step)) listener.onStep(step);
  quickMenuState.steps = steps;
  return walks ? 'walk' : 'held';
};

const routeQuickMenu = (frame: QuickMenuFrame): QuickMenuPlay => {
  const { listener } = quickMenuState;
  if (!listener) return 'free';
  const held = quickMenuBinding(frame.bindings, schemeRuntime.assignments, frame.others) ?? { type: 'none' };
  if (quickMenuState.open) return routeOpen(frame, listener, held);
  const down = isBindingDown(held, frame.sample);
  const opens = openedNow(down, listener);
  quickMenuState.wasDown = down;
  if (!opens) return 'free';
  quickMenuState.open = true;
  quickMenuState.steps = stepsDown(frame, true);
  return listener.walks ? 'walk' : 'held';
};

export { routeQuickMenu };
