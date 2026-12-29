/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useShallow } from 'zustand/react/shallow';
import type { HudMapView } from '@app/compounds/HudMap';
import { aroundView } from './around-view';
import { mapFactsNow } from './map-facts-now';
import { mapPlaceOf } from './map-place-of';
import { poseOf } from './pose-of';
import { useMapFile } from './useMapFile';
import type { MapSignGroup } from './map-view.type';

const useMapAround = (wanted: boolean, signs: ReadonlySet<MapSignGroup>, turns: boolean): HudMapView | null => {
  const place = useGameUIStore(useShallow((s) => (wanted ? mapPlaceOf(s.map) : null)));
  const file = useMapFile(place);

  return useMemo(() => {
    if (!place || !file) return null;
    const pose = (): ReturnType<HudMapView['pose']> => poseOf(useGameUIStore.getState().map, file);
    return { ...aroundView({ place, file, facts: mapFactsNow(), signs }), pose, turns };
  }, [file, place, signs, turns]);
};

export { useMapAround };
