/* @layer renderer-stores @kind logic */
import { ownPlaceOf, racePlacesOf } from '@rotp/race-lobby';
import type { OwnPlace } from '@rotp/race-lobby';
import type { RaceLobbyStore } from './race-lobby-store.type';

const ownRacePlace = ({ state }: Pick<RaceLobbyStore, 'state'>): OwnPlace | null => {
  if (state === null || (state.phase !== 'running' && state.results === null)) return null;
  const { members, standings, results, memberId } = state;
  return ownPlaceOf(racePlacesOf({ members, rows: standings, results: results?.rows ?? null, me: memberId }));
};

export { ownRacePlace };
