/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RaceLobbyState } from '@rotp/race-lobby';
import type { LobbyMessage, LobbyNoteFacts } from '../RaceLobby.type';
import { failureText } from '@app/game/race-lobby';
import { roomNote } from './room-note';

const endedNote = ({ failure, end }: RaceLobbyState, isFull: boolean): LobbyMessage => {
  if (end === 'removed' && isFull) return { tone: 'warning', text: msg('race-lobby:failure.lobby-full'), canRetry: true };
  if (end === 'removed') return { tone: 'warning', text: msg('race-lobby:status.removed'), canRetry: false };
  if (failure !== null) return { tone: 'warning', text: failureText(failure), canRetry: true };
  return { tone: 'info', text: msg('race-lobby:status.left'), canRetry: true };
};

const joinedNote = (state: RaceLobbyState, isPlaying: boolean): LobbyMessage | null => {
  const { phase, problem } = state;
  const room = roomNote(state);
  if (room !== null) return room;
  if (phase === 'running' && !isPlaying) return { tone: 'warning', text: msg('race-lobby:status.play-now'), canRetry: false };
  return problem === null ? null : { tone: 'warning', text: failureText(problem), canRetry: false };
};

const noteOf = (state: RaceLobbyState | null, { isPlaying, isFull }: LobbyNoteFacts): LobbyMessage | null => {
  if (state === null || state.status === 'connecting' || state.status === 'reconnecting') {
    return { tone: 'info', text: msg('race-lobby:status.connecting'), canRetry: false };
  }
  if (state.status === 'ended') return endedNote(state, isFull);
  if (state.setupCheck.status === 'failed') return { tone: 'warning', text: state.setupCheck.problem.message, canRetry: false };
  if (state.setupCheck.status === 'checking') return { tone: 'info', text: msg('race-lobby:status.checking'), canRetry: false };
  return joinedNote(state, isPlaying);
};

export { noteOf };
