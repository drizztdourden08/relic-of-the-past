/* @layer electron-main @kind logic */
import type { Demand } from '@rotp/stream-views';
import type { ServerState } from './server-state.type';
import type { FeedPort } from './server.type';

const createFeedIntake = ({ clients, store }: Pick<ServerState, 'clients' | 'store'>) => {
  const open: { feed: FeedPort | null; sound: FeedPort | null } = { feed: null, sound: null };

  const acceptSound = (port: FeedPort | null): void => {
    open.sound?.close();
    open.sound = port;
    port?.on('message', ({ data }) => store.take(data));
    port?.start();
  };

  const accept = (feed: FeedPort): void => {
    open.feed?.close();
    open.feed = feed;
    acceptSound(null);
    store.clear();
    feed.on('message', ({ data, ports }) => {
      const soundPort = ports?.[0];
      if (soundPort) acceptSound(soundPort);
      else store.take(data);
    });
    feed.start();
    feed.postMessage(clients.demand());
  };

  const close = (): void => {
    open.feed?.close();
    acceptSound(null);
  };

  return { accept, close, ask: (demand: Demand): void => open.feed?.postMessage(demand) };
};

export { createFeedIntake };
