/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import type { MenuTap } from '@app/input/menu-presses';
import { PRESSED_MS } from '../LayoutMenuView.constants';

const usePressedSlot = (): { pressed: number; notePress: (tap: MenuTap) => void } => {
  const [pressed, setPressed] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notePress = useCallback(({ slot }: MenuTap) => {
    if (!slot || slot <= 0) return;
    clearTimeout(timer.current);
    setPressed(slot);
    timer.current = setTimeout(() => setPressed(0), PRESSED_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { pressed, notePress };
};

export { usePressedSlot };
