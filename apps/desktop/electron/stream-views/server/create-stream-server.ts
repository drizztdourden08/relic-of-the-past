/* @layer electron-main @kind logic */
import { FEED_PATH_PREFIX, loopbackHosts } from '@rotp/stream-views';
import { createClients } from './create-clients';
import { createFeedStore } from './create-feed-store';
import { createNetworkListeners } from './create-network-listeners';
import { createStatusClock } from './create-status-clock';
import { openListener } from './open-listener';
import type { FeedPort, ServerConfig, ServerDeps, StreamServer } from './server.type';
import type { ServerState } from './server-state.type';
import { statusOf } from './status-of';
import { watchOf } from './watch-of';

const createStreamServer = (first: ServerConfig, { peerKindOf, onStatus }: ServerDeps): StreamServer => {
  const live: { config: ServerConfig; feed: FeedPort | null } = { config: first, feed: null };
  const hooks = { clientsChanged: (): void => undefined, report: (): void => undefined };
  const clients = createClients(() => hooks.clientsChanged());
  const store = createFeedStore(clients);
  const state: ServerState = { config: () => live.config, clients, store, peerKindOf };
  const { port, loopbackAddress } = first;
  const scope = { from: 'this-computer', hosts: loopbackHosts(port) } as const;
  const loopback = openListener({ address: loopbackAddress, port, scope, onState: () => hooks.report() }, state);
  const network = createNetworkListeners(port, state, () => hooks.report());
  const clock = createStatusClock((seconds) => {
    onStatus(statusOf({ config: live.config, loopback, network: network.open, clients: clients.takeRates(seconds) }));
  });

  hooks.report = clock.tick;
  hooks.clientsChanged = (): void => {
    const demand = clients.demand();
    store.prune(demand);
    live.feed?.postMessage(demand);
    clock.runWhile(clients.size() > 0);
    clock.tick();
  };

  const configure = (config: ServerConfig): void => {
    const keyChanged = config.networkKey !== live.config.networkKey;
    live.config = config;
    network.sync(config);
    clients.drop((client) => {
      const stillServed = watchOf(`${FEED_PATH_PREFIX}${client.path}`, config) !== null;
      return stillServed && !(keyChanged && client.from === 'network');
    });
    clock.tick();
  };

  const acceptFeed = (feed: FeedPort): void => {
    live.feed?.close();
    live.feed = feed;
    store.clear();
    feed.on('message', ({ data }) => store.take(data));
    feed.start();
    feed.postMessage(clients.demand());
  };

  const close = (): void => {
    clock.stop();
    live.feed?.close();
    loopback.close();
    network.close();
  };

  network.sync(first);
  return { configure, acceptFeed, close };
};

export { createStreamServer };
