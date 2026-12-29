/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { getInputManager } from '@app/game';
import { PAD_QUIET_MS } from '../HideRoundCard.constants';

const usePadPress = (isOn: boolean, onPress: () => void): void => {
  const pressRef = useRef(onPress);
  pressRef.current = onPress;

  useEffect(() => {
    if (!isOn) return undefined;
    const openedAt = performance.now();
    const held = new Map<string, readonly boolean[]>();
    return getInputManager().onInputState((states) => {
      for (const [key, { buttons }] of states) {
        const before = held.get(key);
        held.set(key, [...buttons]);
        const isNew = before !== undefined && buttons.some((isDown, at) => isDown && !before[at]);
        if (isNew && performance.now() - openedAt > PAD_QUIET_MS) pressRef.current();
      }
    });
  }, [isOn]);
};

export { usePadPress };
