/* @layer renderer-stores @kind hook */
import { useMemo } from 'react';
import { ownPlaceOf } from '@rotp/race-lobby';
import type { OwnPlace } from '@rotp/race-lobby';
import { useRaceRoomStore } from '../race-room-store';
import { ownRacePlace } from './own-race-place';
import { useRaceLobbyStore } from './useRaceLobbyStore';

const useRacePlace = (): OwnPlace | null => {
  const state = useRaceLobbyStore((s) => s.state);
  const places = useRaceRoomStore((s) => s.places);
  return useMemo(() => ownRacePlace({ state }) ?? (places.length > 1 ? ownPlaceOf(places) : null), [places, state]);
};

export { useRacePlace };
