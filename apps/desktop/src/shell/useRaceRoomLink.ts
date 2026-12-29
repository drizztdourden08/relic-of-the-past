/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useNetworkStatus, useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { roomPlacesOf } from '@rotp/race-lobby';
import { isRoomRace, tellRoomEnd } from '@app/game/race-room';
import { useRaceRoomStore } from '@app/stores/race-room-store';

const useRaceRoomLink = (): void => {
  const isRace = useProfilesStore((s) => s.active !== null && isRoomRace(s.active));
  const status = useNetworkStatus();
  const { connection } = useOnlineConnection();
  const me = connection.slotName ?? '';

  useEffect(() => {
    if (isRace) useRaceRoomStore.setState({ places: roomPlacesOf(status?.players ?? [], me) });
  }, [isRace, me, status]);

  useEffect(() => (isRace ? tellRoomEnd() : undefined), [isRace]);
};

export { useRaceRoomLink };
