/* @layer renderer-lib @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';

interface LobbyPlace {
  server: string;
  code: string;
  name: string;
  joinToken?: string;
  hostToken?: string;
  token?: string;
}

type OpenPart = Pick<LobbyPlace, 'server' | 'code' | 'name'>;

interface OpenLobby {
  server: string;
  password: string;
  title: string;
  play: 'seek' | 'together';
  options: { name: string; value: string | number | boolean }[];
  facts: LobbyFact[];
}

interface EntryPart {
  key: string;
  at: number;
  count: number;
  text: string;
}

interface WaitingPart {
  part: EntryPart;
  isSent: boolean;
}

interface LobbyFact {
  name: string;
  value: string;
}

type LobbyPlan = Omit<OpenLobby, 'play'> & Pick<LobbyPlace, 'name'>;

interface LiveLobby {
  session: PlaySession;
  stop: (isLeaving: boolean) => void;
}

interface LifeSetup {
  play: OpenLobby['play'];
  placeId: string;
  start: (session: PlaySession, name: string) => (isLeaving: boolean) => void;
  refusalOf: (setup: { facts: readonly LobbyFact[] }) => Text | null;
}

type FrameRouter = (bytes: Uint8Array) => { place?: string } | null;

type LobbySession = Pick<PlaySession, 'live' | 'relay' | 'seek' | 'state' | 'subscribe' | 'table'>;

export type { EntryPart, FrameRouter, LifeSetup, LiveLobby, LobbyPlace, LobbySession, LobbyPlan, OpenLobby, OpenPart, WaitingPart };
