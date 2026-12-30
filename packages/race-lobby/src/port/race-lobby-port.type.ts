/* @layer packages @kind types */
import type { BuildRule, LobbyRoom, LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceJoinConfig, RaceJoinDeps, RaceProblem, RaceSession } from './race-session.type';

interface RaceOpenConfig {
  server: string;
  name: string;
  play: 'race';
  room: LobbyRoom;
  builds?: BuildRule;
  setup: LobbySetup;
  password?: string;
}

interface RaceLobbyRef {
  code: string;
  joinToken: string;
  hostToken: string;
}

type RaceOpenResult = { ok: true; lobby: RaceLobbyRef } | { ok: false; failure: RaceProblem };

interface RaceLobbyPort {
  open: (config: RaceOpenConfig) => Promise<RaceOpenResult>;
  join: (config: RaceJoinConfig, deps: RaceJoinDeps & { code: string | null }) => RaceSession;
}

export type { RaceLobbyPort, RaceLobbyRef, RaceOpenConfig, RaceOpenResult };
