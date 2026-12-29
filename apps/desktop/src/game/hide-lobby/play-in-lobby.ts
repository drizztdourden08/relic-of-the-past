/* @layer bridge-wasm @kind logic */
import type { RoomList } from '@rotp/play-together';
import { hideAndSeek, splitLink } from '../hide-and-seek';
import { createLobbyChannel } from '../play-lobby';
import type { LobbySession } from '../play-lobby';
import { startTogether } from '../together/start-together';
import { createFrameRouter } from './create-frame-router';
import { lobbyKeeperOf } from './lobby-keeper-of';
import { lobbyPeople } from './lobby-people';

const NOTHING_SHARED: RoomList = { append: () => undefined, listen: () => undefined };

const playInLobby = (session: LobbySession, me: string): ((isLeaving: boolean) => void) => {
  const { people, channel } = lobbyPeople(session, createLobbyChannel(session, createFrameRouter()));
  const { together, hide } = splitLink(channel);
  const stopTogether = startTogether({ channel: together, list: NOTHING_SHARED }, { name: me, share: 'see' }, () => undefined);
  hideAndSeek.start(lobbyKeeperOf(session, { ...hide, showPoseTo: () => undefined }, me, people), me);
  return (isLeaving) => {
    hideAndSeek.stop(isLeaving);
    stopTogether();
  };
};

export { playInLobby };
