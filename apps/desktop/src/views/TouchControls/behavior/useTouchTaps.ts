/* @layer renderer-app @kind hook */
import { useMemo, useRef } from 'react';
import type { PointerEvent } from 'react';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';
import type { TouchTapping } from './useTouchTaps.type';

const useTouchTaps = (): TouchTapping => {
  const fingers = useRef(new Set<number>());
  return useMemo(() => ({
    begin: ({ pointerId, clientX, clientY }: PointerEvent<HTMLElement>, isOnButton: boolean): boolean => {
      const isTap = useTouchControlsStore.getState().taps?.holds(clientX, clientY, isOnButton) ?? false;
      if (isTap) fingers.current.add(pointerId);
      return isTap;
    },
    end: ({ pointerId, clientX, clientY }: PointerEvent<HTMLElement>): boolean => {
      const isTap = fingers.current.delete(pointerId);
      if (isTap) useTouchControlsStore.getState().taps?.tap(clientX, clientY);
      return isTap;
    },
    clear: (): void => fingers.current.clear(),
  }), []);
};

export { useTouchTaps };
