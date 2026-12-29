/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { liveSettingsNow } from '@app/game/live-settings';
import { hudStyleForPicture, requestEnhancedFallback } from '@rotp/game-core';
import { RESIZE_SETTLE_MS } from '../GameOverlay.constants';

const useEnhancedAspectWatch = (): void => {
  useEffect(() => {
    const check = (): void => {
      const settings = liveSettingsNow();
      if (settings && hudStyleForPicture(settings)) requestEnhancedFallback();
    };

    let timer = window.setTimeout(check, RESIZE_SETTLE_MS);
    const onResize = (): void => {
      window.clearTimeout(timer);
      timer = window.setTimeout(check, RESIZE_SETTLE_MS);
    };

    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);
};

export { useEnhancedAspectWatch };
