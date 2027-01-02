/* @layer renderer-lib @kind hook */
import { useEffect, useMemo } from 'react';
import { mapPlaceOf } from '@app/game/map-view/map-place-of';
import { useMapFacts } from '@app/game/map-view/useMapFacts';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { hiddenScreens } from './hidden-screens';
import { pinsOf } from './pins-of';
import { placeNameAt } from './place-name-at';
import { knownPlaces } from './known-places';
import { pressLanding } from './press-landing';
import { pressPin } from './press-pin';
import { startOf } from './start-of';
import { useMarkPictures } from './useMarkPictures';
import { useWorldLists } from './useWorldLists';
import { worldMoves } from './world-moves';
import { worldNumbers } from './world-numbers';
import { worldPictures } from './world-pictures';
import { worldSight } from './world-sight';
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldPage } from './world-page.type';

const useWorldPage = (): WorldPage | null => {
  const { hasOwnMaps, movesMapWater, hidesUnseenMap, mapPins, isBirdByNumber } = useHudSettingsStore();
  const isInDungeon = useGameUIStore((s) => mapPlaceOf(s.map).kind === 'dungeon');
  const isOn = hasOwnMaps && !isInDungeon;
  const save = useMapFacts(isOn)?.save ?? null;
  const pictures = useMemo(() => (isOn ? worldPictures() : null), [isOn]);
  const pictureOf = useMarkPictures(isOn);
  const zoom = useMapPageStore((s) => s.zoom);
  const { look, cursor, side: asked, landing, landings, standIn, reset } = useWorldMapStore();
  const lists = useWorldLists(isOn, { side: asked, landing });
  const { here = 'light', side = 'light' } = lists ?? {};
  const nameAt = useMemo(() => (save ? placeNameAt(save, side) : undefined), [save, side]);
  const places = useMemo(() => (save ? knownPlaces(save, side) : []), [save, side]);

  useEffect(() => { standIn(here); }, [here, standIn]);
  useEffect(() => reset, [reset]);

  return useMemo(() => {
    if (!save || !pictures || !lists) return null;
    const { marks } = lists;
    const isBirdAsked = landing !== null;
    const sight = (): WorldMapSight => worldSight(look ?? startOf(marks), zoom);
    return {
      numbers: worldNumbers({ save, here, side, zoom, hasCursor: cursor !== null, isByNumber: isBirdByNumber, landings: isBirdAsked ? landings : null }),
      view: {
        pictures, side, hidden: hiddenScreens(save, side, hidesUnseenMap), quality: 'full', movesWater: movesMapWater, pictureOf,
        pins: pinsOf(mapPins, side), sight, marks, cursor, nameAt, places,
        moves: worldMoves(sight, (spot) => (isBirdAsked ? pressLanding(marks, spot) : pressPin({ side, ...spot }))),
      },
    };
  }, [
    cursor, here, hidesUnseenMap, isBirdByNumber, landing, landings, lists, look, mapPins, movesMapWater, nameAt, pictureOf, pictures, places, save, side, zoom,
  ]);
};

export { useWorldPage };
