/* @layer renderer-lib @kind logic */
import { roomCountdownOf } from '@rotp/race-lobby';
import { cancelRaceStart, startRaceFrom } from '@app/game/run';
import { useRaceStore } from '@app/stores/race-store';
import { MS_PER_SECOND } from './race-room.constants';

const followRoomCountdown = (packet: Parameters<typeof roomCountdownOf>[0], at: number): void => {
  const seconds = roomCountdownOf(packet);
  if (seconds === null) return;
  const { phase, mismatch } = useRaceStore.getState();
  if (mismatch.length > 0) return;
  if (phase === 'countdown') cancelRaceStart();
  if (phase === 'ready' || phase === 'countdown') startRaceFrom(at + seconds * MS_PER_SECOND);
};

export { followRoomCountdown };
