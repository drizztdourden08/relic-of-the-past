/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import { useMapFacts } from '@app/game/map-view/useMapFacts';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { hiddenScreens } from './hidden-screens';
import { pinsOf } from './pins-of';
import { placeNameAt } from './place-name-at';
import { sideHere } from './side-here';
import { useMarkPictures } from './useMarkPictures';
import { useWorldLists } from './useWorldLists';
import { worldMoves } from './world-moves';
import { worldNumbers } from './world-numbers';
import { worldPictures } from './world-pictures';
import { worldSight } from './world-sight';
import { worldSpot } from './world-spot';
import { SPECIAL_AREA } from './world-page.constants';
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldPage } from './world-page.type';

const useWorldPage = (): WorldPage | null => {
  const { hasOwnMaps, movesMapWater, hidesUnseenMap, mapPins } = useHudSettingsStore();
  const area = useGameUIStore((s) => (s.map.isIndoors ? SPECIAL_AREA : s.map.overworldScreenIndex));
  const isOutside = hasOwnMaps && area < SPECIAL_AREA;
  const facts = useMapFacts(isOutside);
  const pictures = useMemo(() => (isOutside ? worldPictures() : null), [isOutside]);
  const pictureOf = useMarkPictures(isOutside);
  const zoom = useMapPageStore((s) => s.zoom);
  const { look, cursor, side: asked, reset } = useWorldMapStore();
  const here = sideHere(area);
  const side = asked ?? here;
  const lists = useWorldLists(isOutside, { side });
  const save = facts?.save ?? null;
  const nameAt = useMemo(() => (save ? placeNameAt(save, side) : undefined), [save, side]);

  useEffect(() => reset, [reset]);

  return useMemo(() => {
    if (!save || !pictures || !lists) return null;
    const { linkX, linkY } = useGameUIStore.getState().map;
    const sight = (): WorldMapSight => worldSight(look ?? worldSpot(linkX, linkY), zoom);
    return {
      numbers: worldNumbers({ save, here, side, zoom, hasCursor: cursor !== null }),
      view: {
        pictures, side, hidden: hiddenScreens(save, side, hidesUnseenMap), quality: 'full', movesWater: movesMapWater, pictureOf,
        pins: pinsOf(mapPins, side), moves: worldMoves(side, sight), sight, marks: lists.marks, cursor, nameAt,
      },
    };
  }, [cursor, here, hidesUnseenMap, lists, look, mapPins, movesMapWater, nameAt, pictureOf, pictures, save, side, zoom]);
};

export { useWorldPage };
