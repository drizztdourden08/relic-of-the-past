/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useMapFacts } from '@app/game/map-view/useMapFacts';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { hiddenScreens } from './hidden-screens';
import { useMarkPictures } from './useMarkPictures';
import { useWorldLists } from './useWorldLists';
import { worldPictures } from './world-pictures';
import { worldSight } from './world-sight';
import { worldSpot } from './world-spot';
import { DARK_AREA, SPECIAL_AREA } from './world-page.constants';
import type { WorldPage } from './world-page.type';

const useWorldPage = (hidesUnseen: boolean): WorldPage | null => {
  const isOn = useHudSettingsStore((s) => s.hasOwnMaps);
  const movesWater = useHudSettingsStore((s) => s.movesMapWater);
  const area = useGameUIStore((s) => (s.map.isIndoors ? SPECIAL_AREA : s.map.overworldScreenIndex));
  const isOutside = isOn && area < SPECIAL_AREA;
  const facts = useMapFacts(isOutside);
  const pictures = useMemo(() => (isOutside ? worldPictures() : null), [isOutside]);
  const pictureOf = useMarkPictures(isOutside);
  const lists = useWorldLists(isOutside);
  const zoom = useMapPageStore((s) => s.zoom);

  return useMemo(() => {
    if (!facts || !pictures || !lists) return null;
    const side = area < DARK_AREA ? 'light' : 'dark';
    const { linkX, linkY } = useGameUIStore.getState().map;
    const hero = worldSpot(linkX, linkY);
    return {
      numbers: { world_ready: 1, map_zoom: zoom },
      view: {
        pictures, side, hidden: hiddenScreens(facts.save, side, hidesUnseen), quality: 'full', movesWater, pictureOf,
        pins: [], marks: lists.marks, sight: () => worldSight(hero, zoom),
      },
    };
  }, [area, facts, hidesUnseen, lists, movesWater, pictureOf, pictures, zoom]);
};

export { useWorldPage };
