/* @layer packages @kind constants */
import type { RaceLobbyState } from '../port/race-session.type';

const STATE_AT_START: RaceLobbyState = {
  status: 'connecting', token: null, memberId: null, isHost: false, lobby: null, phase: null, members: [], lateJoin: false, setup: null,
  setupCheck: { status: 'none' }, clock: null, start: null, standings: [], results: null, problem: null, failure: null, end: null,
  forgetToken: false,
};

const PING_COUNT = 5;

const PING_GAP_MS = 150;

const OPEN_WAIT_MS = 10000;

const MESSAGE_MAX_BYTES = 1048576;

export { MESSAGE_MAX_BYTES, OPEN_WAIT_MS, PING_COUNT, PING_GAP_MS, STATE_AT_START };
