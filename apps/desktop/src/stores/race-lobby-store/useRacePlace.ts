/* @layer renderer-stores @kind hook */
import { useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { ownRacePlace } from './own-race-place';
import { useRaceLobbyStore } from './useRaceLobbyStore';

const useRacePlace = (): { place: number; racers: number } | null => {
  const { place, racers } = useRaceLobbyStore(useShallow((s) => {
    const own = ownRacePlace(s);
    return { place: own?.place ?? 0, racers: own?.racers ?? 0 };
  }));
  return useMemo(() => (place === 0 ? null : { place, racers }), [place, racers]);
};

export { useRacePlace };
