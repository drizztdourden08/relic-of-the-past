/* @layer renderer-hud @kind hook */
import { useCallback, useSyncExternalStore } from 'react';
import { DPAD_ARMS, buildInputSample, isBindingDown } from '@rotp/input-mapping';
import type { ModernBindings } from '@rotp/game-data';
import { ARM_BITS } from '@app/hud/dpad-picture';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';

const useHeldArms = (bindings: ModernBindings | null): number => {
  const subscribe = useCallback((listener: () => void) => peekInputManager()?.onInputState(listener) ?? (() => undefined), []);
  const readBits = useCallback((): number => {
    const manager = peekInputManager();
    if (!manager || !bindings) return 0;
    const sample = buildInputSample(manager.allPressedKeys, manager.hidStates, manager.allowed);
    return bindings.slots.reduce((bits, { position, binding }) => {
      const arm = DPAD_ARMS.find((one) => one === position);
      return arm && isBindingDown(binding, sample) ? bits | ARM_BITS[arm] : bits;
    }, 0);
  }, [bindings]);

  return useSyncExternalStore(subscribe, readBits);
};

export { useHeldArms };
