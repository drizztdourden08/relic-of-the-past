/* @layer electron-main @kind types */
import type { PeerKind, StreamClient } from '@rotp/stream-views';
import type { createClients } from './create-clients';
import type { createFeedStore } from './create-feed-store';
import type { openListener } from './open-listener';
import type { ClientOrigin, ServerConfig } from './server.type';

type Clients = ReturnType<typeof createClients>;

type FeedStore = ReturnType<typeof createFeedStore>;

type Listener = ReturnType<typeof openListener>;

interface ListenerScope { from: ClientOrigin; hosts: readonly string[] }

interface ListenerPlan { address: string; port: number; scope: ListenerScope; onState: () => void }

interface ServerState {
  config: () => ServerConfig;
  clients: Clients;
  store: FeedStore;
  peerKindOf: (remoteAddress: string | undefined) => PeerKind;
}

interface StatusParts {
  config: ServerConfig;
  loopback: Listener;
  network: ReadonlyMap<string, Listener>;
  clients: readonly StreamClient[];
}

export type { Clients, FeedStore, Listener, ListenerPlan, ListenerScope, ServerState, StatusParts };
