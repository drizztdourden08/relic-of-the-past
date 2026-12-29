/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { setMapWanted } from '@rotp/game-core';
import type { HudMenu } from '@rotp/hud';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';

const useMapWanted = ({ mapPresses = [] }: HudMenu): void => {
  const wanted = useHudSettingsStore((s) => s.hasOwnMaps) && mapPresses.length > 0;

  useEffect(() => {
    setMapWanted(wanted);
    return () => setMapWanted(false);
  }, [wanted]);
};

export { useMapWanted };
