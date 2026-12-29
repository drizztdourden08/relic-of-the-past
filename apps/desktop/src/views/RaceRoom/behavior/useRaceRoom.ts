/* @layer renderer-components @kind hook */
import { useNetworkStatus, useOnlineConnection } from '@drizztdourden08/brock-randomizer/renderer';
import { useRaceRoomStore } from '@app/stores/race-room-store';
import { useRaceStore } from '@app/stores/race-store';

const useRaceRoom = () => {
  const { connection: { serverUrl = null, slotName = '' } } = useOnlineConnection();
  const status = useNetworkStatus();
  const { rules, places } = useRaceRoomStore();
  const isReady = useRaceStore((s) => s.phase === 'ready');
  return { serverUrl, slotName, rules, places, isReady, isConnected: status?.connection === 'connected' };
};

export { useRaceRoom };
