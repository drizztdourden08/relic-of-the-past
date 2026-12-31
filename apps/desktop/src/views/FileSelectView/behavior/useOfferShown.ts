/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { wasmFileSelectShown } from '@rotp/game-core';
import type { FileSelectFrame } from '@rotp/game-core';

/** The core takes no button on the offer of a new game before its page is on screen. */
const useOfferShown = (newGame: FileSelectFrame['newGame'], isOnScreen: boolean): void => {
  useEffect(() => {
    if (newGame === null || !isOnScreen) return undefined;
    const raf = requestAnimationFrame(() => wasmFileSelectShown(newGame));
    return () => cancelAnimationFrame(raf);
  }, [isOnScreen, newGame]);
};

export { useOfferShown };
