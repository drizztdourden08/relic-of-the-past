/* @layer bridge-wasm @kind logic */
import { isHideMessage } from '@rotp/play-modes';
import { poseOfMessage } from '@rotp/play-together';
import type { Channel, ChannelEvents } from '@rotp/play-together';
import type { Audience, HideLinkEvents, SplitLink } from './hide-link.type';

const everybody = (): Audience => 'everybody';

const splitLink = (channel: Channel): SplitLink => {
  let together: ChannelEvents | null = null;
  let hide: HideLinkEvents | null = null;
  let audience = everybody;
  let isOpen = false;

  channel.listen({
    opened: () => {
      isOpen = true;
      together?.opened();
      hide?.opened();
    },
    message: (from, bytes) => {
      if (isHideMessage(bytes)) return hide?.message(from, bytes);
      const pose = hide === null ? null : poseOfMessage(bytes);
      if (pose !== null) hide?.pose(from, pose);
      return together?.message(from, bytes);
    },
    joined: (player) => {
      together?.joined(player);
      hide?.joined(player);
    },
    left: (player) => {
      together?.left(player);
      hide?.left(player);
    },
  });

  return {
    together: {
      send: (bytes, to) => {
        const allowed = to === undefined && poseOfMessage(bytes) !== null ? audience() : 'everybody';
        if (allowed === 'everybody') return channel.send(bytes, to);
        for (const player of allowed) channel.send(bytes, player);
      },
      listen: (events) => { together = events; },
      close: channel.close,
    },
    hide: {
      send: channel.send,
      listen: (events) => {
        hide = events;
        if (events === null) audience = everybody;
        else if (isOpen) events.opened();
      },
      showPoseTo: (next) => { audience = next; },
    },
  };
};

export { splitLink };
