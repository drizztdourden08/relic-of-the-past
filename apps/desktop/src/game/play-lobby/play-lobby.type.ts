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

interface OpenLobby {
  server: string;
  password: string;
  title: string;
  play: 'seek' | 'together';
  options: { name: string; value: string | number | boolean }[];
}

interface FrameWay {
  place?: string;
}

type FrameRouter = (bytes: Uint8Array) => FrameWay | null;

type LobbySession = Pick<PlaySession, 'live' | 'relay' | 'seek' | 'state' | 'subscribe' | 'table'>;

export type { FrameRouter, FrameWay, LobbyPlace, LobbySession, OpenLobby };
