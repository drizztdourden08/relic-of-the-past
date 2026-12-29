/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useNetworkStatus, useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { roomPlacesOf, RULES_UNKNOWN } from '@rotp/race-lobby';
import { isRoomRace, tellRoomEnd } from '@app/game/race-room';
import { useRaceRoomStore } from '@app/stores/race-room-store';

const useRaceRoomLink = (): void => {
  const isRace = useProfilesStore((s) => s.active !== null && isRoomRace(s.active));
  const profileId = useProfilesStore((s) => s.active?.id ?? null);
  const status = useNetworkStatus();
  const { connection } = useOnlineConnection();
  const me = connection.slotName ?? '';

  useEffect(() => {
    if (!isRace || status === null) return;
    const { players, progress: { checked, total } } = status;
    useRaceRoomStore.setState({ places: roomPlacesOf(players.map((player) => (player.name === me ? { ...player, checked, total } : player)), me) });
  }, [isRace, me, status]);

  useEffect(() => () => useRaceRoomStore.setState({ rules: RULES_UNKNOWN, places: [] }), [profileId]);

  useEffect(() => (isRace ? tellRoomEnd() : undefined), [isRace]);
};

export { useRaceRoomLink };
