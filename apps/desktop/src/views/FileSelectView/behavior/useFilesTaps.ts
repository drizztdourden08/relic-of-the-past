/* @layer renderer-hud @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';
import { FINGER_REACH } from '../FileSelectView.constants';
import type { FilesPointerInput } from '../FileSelectView.type';
import { fingerOnLine } from './finger-on-line';
import { lineAt } from './line-at';

const useFilesTaps = (container: RefObject<HTMLElement | null>, input: FilesPointerInput): void => {
  const live = useRef(input);
  live.current = input;
  const { open } = input;

  useEffect(() => {
    if (!open) return undefined;
    const { setTaps } = useTouchControlsStore.getState();
    const under = (clientX: number, clientY: number, reach = FINGER_REACH): string | null => {
      const box = container.current?.getBoundingClientRect();
      return box ? lineAt(live.current, box, { clientX, clientY }, reach) : null;
    };
    setTaps({
      holds: (x, y, isOnButton) => under(x, y, isOnButton ? 0 : FINGER_REACH) !== null,
      tap: (x, y) => fingerOnLine(live.current, under(x, y)),
    });
    return () => setTaps(null);
  }, [container, open]);
};

export { useFilesTaps };
