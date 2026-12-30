/* @layer packages @kind constants */
import type { RaceLobbyState } from './race-session.type';

const RACE_LOBBY_AT_START: RaceLobbyState = {
  status: 'connecting', token: null, memberId: null, isHost: false, lobby: null, phase: null, members: [], lateJoin: false, setup: null,
  progress: null, generationFailure: null, started: null, room: null,
  setupCheck: { status: 'none' }, clock: null, start: null, standings: [], results: null, problem: null, failure: null, end: null,
  forgetToken: false,
};

export { RACE_LOBBY_AT_START };
