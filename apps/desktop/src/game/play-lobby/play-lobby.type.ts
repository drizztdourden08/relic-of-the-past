/* @layer renderer-lib @kind types */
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
}

type FrameRouter = (bytes: Uint8Array) => { place?: string } | null;

type LobbySession = Pick<PlaySession, 'live' | 'relay' | 'seek' | 'state' | 'subscribe' | 'table'>;

export type { FrameRouter, LobbyPlace, LobbySession, OpenLobby, OpenPart };
