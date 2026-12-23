/* @layer renderer-lib @kind logic */
import { holdUntilRelease, isBindingDown, quickMenuBinding, schemeRuntime } from '@rotp/input-mapping';
import { cancelDown } from './cancel-down';
import { playSteps } from './play-steps';
import { PICK_STICK, QUICK_STEPS } from './quick-menu.constants';
import { quickMenuState } from './quick-menu-state';
import type { InputBinding } from '@rotp/game-data';
import type { QuickMenuFrame, QuickMenuListener, QuickMenuPlay, QuickStep } from './quick-menu.type';

const stepsDown = ({ sample, bindings }: QuickMenuFrame, withMoves: boolean): QuickStep[] =>
  QUICK_STEPS.filter(step =>
    isBindingDown(PICK_STICK[step], sample) || (withMoves && isBindingDown(bindings.core[step], sample)));

const openedNow = (down: boolean, listener: QuickMenuListener): boolean =>
  down && !quickMenuState.wasDown && listener.onOpen();

const closeWith = (walks: boolean, tell: () => void): void => {
  quickMenuState.open = false;
  quickMenuState.wasDown = true;
  holdUntilRelease(walks);
  tell();
};

const cancelledNow = (frame: QuickMenuFrame, listener: QuickMenuListener): boolean => {
  const before = quickMenuState.cancelDown;
  quickMenuState.cancelDown = cancelDown(frame, listener);
  return quickMenuState.cancelDown && !before;
};

const routeOpen = (frame: QuickMenuFrame, listener: QuickMenuListener, held: InputBinding): QuickMenuPlay => {
  const walks = listener.walks && held.type !== 'keyboard';
  if (cancelledNow(frame, listener)) closeWith(walks, listener.onCancel);
  else if (!isBindingDown(held, frame.sample)) closeWith(walks, listener.onRelease);
  else playSteps(stepsDown(frame, !walks), listener);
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
  quickMenuState.repeating = null;
  quickMenuState.cancelDown = cancelDown(frame, listener);
  return listener.walks ? 'walk' : 'held';
};

export { routeQuickMenu };
