/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import { useMapFacts } from '@app/game/map-view/useMapFacts';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { hiddenScreens } from './hidden-screens';
import { pinsOf } from './pins-of';
import { useMarkPictures } from './useMarkPictures';
import { useWorldLists } from './useWorldLists';
import { worldMoves } from './world-moves';
import { worldPictures } from './world-pictures';
import { worldSight } from './world-sight';
import { worldSpot } from './world-spot';
import { DARK_AREA, SPECIAL_AREA } from './world-page.constants';
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldPage } from './world-page.type';

const useWorldPage = (): WorldPage | null => {
  const { hasOwnMaps, movesMapWater, hidesUnseenMap, mapPins } = useHudSettingsStore();
  const area = useGameUIStore((s) => (s.map.isIndoors ? SPECIAL_AREA : s.map.overworldScreenIndex));
  const isOutside = hasOwnMaps && area < SPECIAL_AREA;
  const facts = useMapFacts(isOutside);
  const pictures = useMemo(() => (isOutside ? worldPictures() : null), [isOutside]);
  const pictureOf = useMarkPictures(isOutside);
  const lists = useWorldLists(isOutside);
  const zoom = useMapPageStore((s) => s.zoom);
  const { look, lookAt } = useWorldMapStore();

  useEffect(() => () => lookAt(null), [lookAt]);

  return useMemo(() => {
    if (!facts || !pictures || !lists) return null;
    const side = area < DARK_AREA ? 'light' : 'dark';
    const { linkX, linkY } = useGameUIStore.getState().map;
    const hero = worldSpot(linkX, linkY);
    const sight = (): WorldMapSight => worldSight(look ?? hero, zoom);
    return {
      numbers: { world_ready: 1, map_zoom: zoom },
      view: {
        pictures, side, hidden: hiddenScreens(facts.save, side, hidesUnseenMap), quality: 'full', movesWater: movesMapWater, pictureOf,
        pins: pinsOf(mapPins, side), moves: worldMoves(side, sight), sight, marks: lists.marks,
      },
    };
  }, [area, facts, hidesUnseenMap, lists, look, mapPins, movesMapWater, pictureOf, pictures, zoom]);
};

export { useWorldPage };
