/* @layer packages @kind types */
import type {
  BuildChallenge, ClientInfo, LobbyRef, LobbyRoom, PlayLobbyPhase, PlayStateMember, Progress, RaceResults, SharedSetup, StandingRow, StandingsVisibility,
} from '@drizztdourden08/archipelia-lobby-protocol';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { HostedStart } from '../hosted/hosted-room.type';

interface RaceSigner {
  publicKey: string;
  sign: (text: string) => Promise<string>;
}

interface RaceProblem {
  code: string;
  message: Text;
}

type RaceSetupCheck =
  | { status: 'none' }
  | { status: 'checking' }
  | { status: 'ok' }
  | { status: 'failed'; problem: { message: Text; field?: string } };

interface RaceLobbyState {
  status: 'connecting' | 'joined' | 'reconnecting' | 'ended';
  token: string | null;
  memberId: string | null;
  isHost: boolean;
  lobby: { id: string; name: string; room: LobbyRoom } | null;
  phase: PlayLobbyPhase | null;
  members: PlayStateMember[];
  lateJoin: boolean;
  setup: SharedSetup | null;
  setupCheck: RaceSetupCheck;
  clock: { offset: number; roundTrip: number } | null;
  start: { at: number; localAt: number; countdownMs: number; visibility: StandingsVisibility } | null;
  progress: { step: string; fraction: number } | null;
  generationFailure: { message: string } | null;
  started: HostedStart | null;
  room: { address: string | null } | null;
  standings: StandingRow[];
  results: RaceResults | null;
  problem: RaceProblem | null;
  failure: (RaceProblem & { forgetToken: boolean }) | null;
  end: 'left' | 'closed' | 'removed' | 'refused' | null;
  forgetToken: boolean;
}

interface RaceJoinConfig {
  server: string;
  lobby: LobbyRef;
  hostToken?: string;
  client: ClientInfo;
  displayName: string;
  game: { id: string; version: string };
  buildCode: string;
  archipelago?: { version: string };
  token?: string | null;
  setupData?: Uint8Array;
}

interface RaceJoinDeps {
  identity?: RaceSigner;
  checkSetup?: (setup: SharedSetup, data: Uint8Array | null) => Promise<{ message: Text; field?: string } | null>;
  answerBuild?: (challenge: BuildChallenge) => Promise<{ hash: string } | { chain: string[] }>;
}

interface RaceReports {
  started: () => boolean;
  progress: (progress: Progress) => boolean;
  paused: (paused: boolean) => boolean;
  finished: (finish: { timeMs: number; runHash: string }) => boolean;
  forfeit: () => boolean;
}

interface RaceHostTools {
  begin: (options: { countdownMs: number; visibility: StandingsVisibility }) => boolean;
  cancel: () => boolean;
  end: () => boolean;
  allowLate: (allow: boolean) => boolean;
  removeMember: (member: string, reason?: string) => boolean;
}

interface RaceSession {
  readonly state: RaceLobbyState;
  subscribe: (listener: (event: unknown, state: RaceLobbyState) => void) => () => void;
  setReady: (ready: boolean) => boolean;
  report: RaceReports;
  host: RaceHostTools;
  leave: () => void;
  close: () => void;
}

export type { RaceHostTools, RaceJoinConfig, RaceJoinDeps, RaceLobbyState, RaceProblem, RaceReports, RaceSession, RaceSetupCheck, RaceSigner };
