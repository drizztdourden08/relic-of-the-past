/* @layer renderer-app @kind hook */
import { useEffect, useRef } from 'react';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { areVerbsDown } from '@app/input/pad-verbs';
import type { VerbPress } from './pad-verbs.type';
import { PRESS_QUIET_MS } from './pad-verbs.constants';

const useVerbPress = ({ verbs, holdMs = 0, isOn, onPress }: VerbPress): void => {
  const pressRef = useRef(onPress);
  pressRef.current = onPress;

  useEffect(() => {
    if (!isOn) return undefined;
    const manager = getInputManager();
    const openedAt = performance.now();
    let since: number | null = null;
    let isArmed = false;
    return manager.onInputState(() => {
      const at = performance.now();
      if (!areVerbsDown(manager, verbs)) {
        since = null;
        isArmed = at - openedAt > PRESS_QUIET_MS;
        return;
      }
      since ??= at;
      if (!isArmed || at - since < holdMs) return;
      isArmed = false;
      pressRef.current();
    });
  }, [isOn, holdMs, verbs]);
};

export { useVerbPress };
