/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import type { RefObject } from 'react';
import { useNavigationStore, usePaletteOpen } from '@drizztdourden08/brock-react';
import { isTextInput } from '@rotp/input-mapping';
import { getInputManager } from '../../../game';

const useGameViewFocus = (viewRef: RefObject<HTMLElement | null>, status: string): void => {
  const screenOpen = useNavigationStore((s) => s.active !== null);
  const searchOpen = usePaletteOpen();

  useEffect(() => {
    if (status !== 'running' || screenOpen || searchOpen) return undefined;
    const manager = getInputManager();
    const takeFocus = (): void => {
      const view = viewRef.current;
      if (!view || manager.isPaused() || isTextInput(view.ownerDocument.activeElement)) return;
      view.focus({ preventScroll: true });
    };
    takeFocus();
    return manager.onPauseChange((paused) => {
      if (!paused) takeFocus();
    });
  }, [viewRef, status, screenOpen, searchOpen]);
};

export { useGameViewFocus };
