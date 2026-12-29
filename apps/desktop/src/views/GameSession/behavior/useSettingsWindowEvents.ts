/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { toast } from '@drizztdourden08/tessera/composites';
import { ENHANCED_FALLBACK_EVENT, ENHANCED_FALLBACK_TOAST_ID, hudStyleForPicture } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import type { AppSettingsStore } from './useSettingsBridge.type';
import { FALLBACK_TOAST_MS } from './settings-window-events.constants';

const useSettingsWindowEvents = (store: AppSettingsStore, fallbackMessage: string): void => {
  useEffect(() => {
    const onChange = (event: Event) => {
      const patch = (event as CustomEvent).detail as Partial<AppSettings> | undefined;
      if (patch) store.getState().patch(patch);
    };
    const onFallback = () => {
      const { settings, patch } = store.getState();
      const style = hudStyleForPicture(settings);
      if (!style) return;
      patch(style);
      if (style.hudStyleWaits) {
        toast({ id: ENHANCED_FALLBACK_TOAST_ID, message: fallbackMessage, variant: 'info', duration: FALLBACK_TOAST_MS });
      } else toast.dismiss(ENHANCED_FALLBACK_TOAST_ID);
    };
    window.addEventListener('settings:change', onChange);
    window.addEventListener(ENHANCED_FALLBACK_EVENT, onFallback);
    return () => {
      window.removeEventListener('settings:change', onChange);
      window.removeEventListener(ENHANCED_FALLBACK_EVENT, onFallback);
    };
  }, [store, fallbackMessage]);
};

export { useSettingsWindowEvents };
