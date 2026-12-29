/* @layer electron-main @kind types */
import type { IncomingMessage } from 'http';
import type { Socket } from 'net';
import type { ListenRefusal, PeerKind, PublicScene, RouteId, RouteSettings, ServerStatus, SliceKind, SoundReport } from '@rotp/stream-views';

interface NetworkAddress { address: string; interface: string }

interface Answer { status: number; type: string; body: Buffer; cookie?: string }

interface ServerConfig {
  port: number;
  loopbackAddress: string;
  pageRoots: readonly string[];
  devServer: string | null;
  spritesDir: string | null;
  routes: Record<RouteId, RouteSettings>;
  scenes: readonly PublicScene[];
  networkKey: string | null;
  networkAddresses: readonly NetworkAddress[];
  soundLabel: string;
  pictureInStep: boolean;
}

interface FeedPort {
  postMessage: (message: unknown) => void;
  on: (event: 'message', listener: (event: { data: unknown; ports?: FeedPort[] }) => void) => unknown;
  start: () => void;
  close: () => void;
}

interface ServerDeps {
  peerKindOf: (remoteAddress: string | undefined) => PeerKind;
  onStatus: (status: ServerStatus) => void;
}

interface StreamServer {
  configure: (config: ServerConfig) => void;
  acceptFeed: (port: FeedPort) => void;
  close: () => void;
}

type HostMessage = { type: 'configure'; config: ServerConfig } | { type: 'feed' };

interface ServerMessage { type: 'status'; status: ServerStatus }

type ClientOrigin = 'this-computer' | 'network';

interface Watch { path: string; route: RouteId | null; needs: readonly SliceKind[]; frames: boolean; bare: boolean; sound: boolean }

interface Client extends Watch {
  id: number;
  preview: boolean;
  socket: Socket;
  from: ClientOrigin;
  address: string;
  sentFrames: number;
  sentBytes: number;
  pending: Buffer;
  soundReport: SoundReport | null;
  hold: number | null;
}

interface KeptFrame { raw: Buffer; packed: Buffer | null }

interface ClientFrame { opcode: number; payload: Buffer; rest: Buffer }

type PageTarget = { roots: readonly string[]; relative: string; page: boolean } | { bytes: Buffer; type: string };

interface DevRequest {
  devServer: string;
  url: URL;
  page: boolean;
  request: IncomingMessage;
}

interface ListenerState { listening: boolean; refused: ListenRefusal | null }

export type {
  Answer, Client, ClientFrame, ClientOrigin, DevRequest, FeedPort, HostMessage, KeptFrame, ListenerState, NetworkAddress, PageTarget, ServerConfig, ServerDeps, ServerMessage, StreamServer, Watch,
};
