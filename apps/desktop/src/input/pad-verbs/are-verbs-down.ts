/* @layer renderer-lib @kind logic */
import { buildInputSample, isBindingDown, schemeRuntime } from '@rotp/input-mapping';
import type { InputManager } from '../input-manager/input-manager';
import { isGameInputLive } from '../input-manager/is-game-input-live';
import type { PadVerb } from './pad-verbs.type';
import { verbControl } from './verb-control';

const areVerbsDown = (manager: InputManager, verbs: readonly PadVerb[]): boolean => {
  if (!isGameInputLive(manager) || schemeRuntime.menuSink.open) return false;
  const sample = buildInputSample(manager.allPressedKeys, manager.hidStates, manager.allowed);
  return verbs.every((verb) => {
    const control = verbControl(manager, verb);
    return control !== null && isBindingDown(control.binding, sample);
  });
};

export { areVerbsDown };
