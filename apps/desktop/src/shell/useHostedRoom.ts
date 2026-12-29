/* @layer renderer-shell @kind hook */
import { useEffect } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { hostedRoomOf } from '@rotp/race-lobby';
import { useRaceLobbyStore } from '@app/stores/race-lobby-store';

const useHostedRoom = (): void => {
  const { profileId, state } = useRaceLobbyStore();
  const profile = useProfilesStore((s) => s.active);
  const { connection: { serverUrl, slotName }, patch } = useOnlineConnection();
  const server = profile !== null && profile.id === profileId ? profile.raceLobby?.server : undefined;
  const started = state?.started ?? null;
  const movedTo = state?.room?.address ?? null;

  useEffect(() => {
    const room = server === undefined || started === null ? null : hostedRoomOf({ server, started, movedTo });
    if (room !== null && (room.serverUrl !== serverUrl || room.slotName !== slotName)) void patch(room);
  }, [movedTo, patch, server, serverUrl, slotName, started]);
};

export { useHostedRoom };
