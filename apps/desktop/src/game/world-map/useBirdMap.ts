/* @layer renderer-lib @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { wasmHostBirdAsked, wasmHostBirdChoose, wasmHostBirdSetWanted } from '@rotp/game-core';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { LOOK_MS } from './world-lists.constants';
import type { BirdMap } from './world-lists.type';

const useBirdMap = (canShow: boolean): BirdMap => {
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps) && canShow;
  const [isAsked, setAsked] = useState(false);

  useEffect(() => {
    if (!isOn) return undefined;
    wasmHostBirdSetWanted(true);
    const timer = setInterval(() => setAsked(wasmHostBirdAsked()), LOOK_MS);
    return () => {
      clearInterval(timer);
      setAsked(false);
      wasmHostBirdSetWanted(false);
    };
  }, [isOn]);

  const choose = useCallback((landing: number | null): boolean => wasmHostBirdChoose(landing), []);

  return { isAsked, choose };
};

export { useBirdMap };
