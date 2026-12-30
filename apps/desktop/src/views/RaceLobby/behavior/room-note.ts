/* @layer renderer-views @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RaceLobbyState } from '@rotp/race-lobby';
import { LAST_STOP } from '../RaceLobby.constants';
import type { LobbyMessage } from '../RaceLobby.type';

const roomNote = ({ phase, generationFailure, isHost }: RaceLobbyState): LobbyMessage | null => {
  if (phase === 'generating') return { tone: 'info', text: msg('race-lobby:hosted.making'), canRetry: false };
  if (phase !== 'failed') return null;
  const reason = (generationFailure?.message ?? '').replace(LAST_STOP, '');
  return { tone: 'warning', text: msg(isHost ? 'race-lobby:hosted.failed-host' : 'race-lobby:hosted.failed', { reason }), canRetry: false };
};

export { roomNote };
