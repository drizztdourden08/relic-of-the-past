/* @layer renderer-lib @kind logic */
import type { Channel, ChannelEvents } from '@rotp/play-together';
import { poseOfMessage } from '@rotp/play-together';
import { createPresence } from './create-presence';
import { LOOK_EVERY_MS } from './play-lobby.constants';
import type { FrameRouter, LobbySession } from './play-lobby.type';

const createLobbyChannel = (session: LobbySession, routeFrame: FrameRouter): Channel => {
  let events: ChannelEvents | null = null;
  let isOpen = false;
  let here = new Set<string>();
  const presence = createPresence();

  const follow = (): void => {
    const { status, members, memberId } = session.state;
    if (events === null || status !== 'joined') {
      isOpen = false;
      return;
    }
    if (!isOpen) presence.forget();
    const now = presence.of(members.filter(({ id, admission }) => admission === 'approved' && id !== memberId).map(({ id }) => id));
    if (!isOpen) {
      isOpen = true;
      events.opened();
    }
    for (const id of now) if (!here.has(id)) events.joined(id);
    for (const id of here) if (!now.has(id)) events.left(id);
    here = now;
  };

  const stop = session.subscribe((event) => {
    if (event.type !== 'relay' && event.type !== 'live') return follow();
    presence.hear(event.from);
    return events?.message(event.from, event.data);
  });
  const timer = setInterval(follow, LOOK_EVERY_MS);

  return {
    send: (bytes, to) => {
      if (poseOfMessage(bytes) === null) {
        session.relay.send(bytes, to);
        return;
      }
      const way = routeFrame(bytes);
      if (way !== null) session.live.send(bytes, way.place);
    },
    listen: (listener) => {
      events = listener;
      follow();
    },
    close: () => {
      clearInterval(timer);
      stop();
      events = null;
    },
  };
};

export { createLobbyChannel };
