/* @layer renderer-lib @kind logic */
import type { RaceLobbyState } from '@rotp/race-lobby';
import { cancelRaceStart, startRaceFrom } from '@app/game/run';
import { useRaceStore } from '@app/stores/race-store';

const followRaceStart = (before: RaceLobbyState | null, { start }: RaceLobbyState): void => {
  const { phase, mismatch } = useRaceStore.getState();
  if (start !== null && phase === 'ready' && mismatch.length === 0) startRaceFrom(start.localAt);
  if (start === null && (before?.start ?? null) !== null && phase === 'countdown') cancelRaceStart();
};

export { followRaceStart };
