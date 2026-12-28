/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import type { GameSettings } from '@rotp/features';
import { TITLE_BAR_HINT_ATTRIBUTE, TITLE_BAR_HINT_MODE } from '../GameSession.constants';

const useTitleBarHint = (windowMode: GameSettings['windowMode']): void => {
  const hinting = windowMode === TITLE_BAR_HINT_MODE;
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute(TITLE_BAR_HINT_ATTRIBUTE, hinting);
    return () => root.removeAttribute(TITLE_BAR_HINT_ATTRIBUTE);
  }, [hinting]);
};

export { useTitleBarHint };
