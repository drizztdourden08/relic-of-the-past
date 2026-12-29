/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useShallow } from 'zustand/react/shallow';
import type { HudMapView } from '@app/compounds/HudMap';
import { aroundView } from './around-view';
import { mapPlaceOf } from './map-place-of';
import { poseOf } from './pose-of';
import { useMapFacts } from './useMapFacts';
import { useMapFile } from './useMapFile';
import type { MapSignGroup } from './map-view.type';

const useMapAround = (wanted: boolean, signs: ReadonlySet<MapSignGroup>, turns: boolean): HudMapView | null => {
  const place = useGameUIStore(useShallow((s) => (wanted ? mapPlaceOf(s.map) : null)));
  const facts = useMapFacts(wanted);
  const file = useMapFile(facts ? place : null);

  return useMemo(() => {
    if (!place || !file || !facts) return null;
    const pose = (): ReturnType<HudMapView['pose']> => poseOf(useGameUIStore.getState().map, file);
    return { ...aroundView({ place, file, facts, signs }), pose, turns };
  }, [facts, file, place, signs, turns]);
};

export { useMapAround };
