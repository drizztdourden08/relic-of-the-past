/* @layer electron-main @kind types */
import type { PeerKind } from '@rotp/stream-views';
import type { Clients } from './create-clients';
import type { FeedStore } from './create-feed-store';
import type { ClientOrigin, ServerConfig } from './server.type';

interface ListenerScope { from: ClientOrigin; hosts: readonly string[] }

interface ServerState {
  config: () => ServerConfig;
  clients: Clients;
  store: FeedStore;
  peerKindOf: (remoteAddress: string | undefined) => PeerKind;
}

export type { ListenerScope, ServerState };
