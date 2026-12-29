/* @layer renderer-hud @kind hook */
import { useEffect, useMemo } from 'react';
import { setMapWanted } from '@rotp/game-core';
import type { HudMenu } from '@rotp/hud';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { menuShowsWorldMap } from './menu-shows-world-map';

const useMapWanted = (menu: HudMenu): void => {
  const isWanted = useHudSettingsStore((s) => s.hasOwnMaps) && Boolean(menu.mapPresses?.length);
  const hasWorld = useMemo(() => menuShowsWorldMap(menu), [menu]);

  useEffect(() => {
    setMapWanted({ dungeon: isWanted, world: isWanted && hasWorld });
    return () => setMapWanted({ dungeon: false, world: false });
  }, [hasWorld, isWanted]);
};

export { useMapWanted };
