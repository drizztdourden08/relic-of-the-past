/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { raceLobbyLink } from '@app/game/race-lobby';
import { useRaceLobbyStore } from '@app/stores/race-lobby-store';
import { useRunStore } from '@app/stores/run-store';

const useRaceLobby = (profile: Profile | null) => {
  const { profileId, state, isFull } = useRaceLobbyStore();
  const mine = profile !== null && profileId === profile.id;
  const again = useCallback(() => {
    if (profile !== null) void raceLobbyLink.connect(profile);
  }, [profile]);
  const isPlaying = useRunStore(({ profileId: played, run }) => run !== null && played === profile?.id);
  return { state: mine ? state : null, session: mine ? raceLobbyLink.session() : null, isPlaying, isFull, again };
};

export { useRaceLobby };
