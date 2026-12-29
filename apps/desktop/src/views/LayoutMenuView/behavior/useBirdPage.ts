/* @layer renderer-hud @kind hook */
import { useEffect, useMemo } from 'react';
import { wasmGetWorldMapFacts } from '@rotp/game-core';
import type { HudMenu } from '@rotp/hud';
import { useBirdMap } from '@app/game/world-map';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { setMenuRouting } from '@app/stores/pause-menu-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { NO_LANDINGS } from '../LayoutMenuView.constants';
import { menuShowsWorldMap } from './menu-shows-world-map';

const useBirdPage = (menu: HudMenu): boolean => {
  const hasPage = useMemo(() => Boolean(menu.mapPresses?.length) && menuShowsWorldMap(menu), [menu]);
  const isAsked = useBirdMap(useHudSettingsStore((s) => s.hasOwnMaps) && hasPage);
  const { askLanding, chooseLanding } = useWorldMapStore.getState();

  useEffect(() => {
    if (!isAsked) return undefined;
    const facts = wasmGetWorldMapFacts();
    askLanding(facts?.landings ?? NO_LANDINGS, facts?.hero?.side ?? 'light');
    setMenuRouting(true);
    return () => {
      setMenuRouting(false);
      chooseLanding(null);
    };
  }, [askLanding, chooseLanding, isAsked]);

  return isAsked;
};

export { useBirdPage };
