/* @layer renderer-hud @kind hook */
import { useEffect, useMemo } from 'react';
import type { HudMenu } from '@rotp/hud';
import { useBirdMap } from '@app/game/world-map';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { setMenuRouting } from '@app/stores/pause-menu-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { FIRST_LANDING } from '../LayoutMenuView.constants';
import { menuShowsWorldMap } from './menu-shows-world-map';

const useBirdPage = (menu: HudMenu): boolean => {
  const hasPage = useMemo(() => Boolean(menu.mapPresses?.length) && menuShowsWorldMap(menu), [menu]);
  const isAsked = useBirdMap(useHudSettingsStore((s) => s.hasOwnMaps) && hasPage);
  const { chooseLanding, reset } = useWorldMapStore.getState();

  useEffect(() => {
    if (!isAsked) return undefined;
    reset();
    chooseLanding(FIRST_LANDING);
    setMenuRouting(true);
    return () => {
      setMenuRouting(false);
      chooseLanding(null);
    };
  }, [chooseLanding, isAsked, reset]);

  return isAsked;
};

export { useBirdPage };
