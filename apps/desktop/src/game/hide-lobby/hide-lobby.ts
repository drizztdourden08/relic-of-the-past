/* @layer bridge-wasm @kind logic */
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { whenCoreReady } from '@rotp/game-core';
import { seekOptionsOf } from '@rotp/play-modes';
import type { HideRules } from '@rotp/play-modes';
import { HIDE_LOBBY_AT_REST, useHideLobbyStore } from '@app/stores/hide-lobby-store';
import { hideAndSeek } from '../hide-and-seek';
import { createLobbyPlace, joinLobby, openLobby } from '../play-lobby';
import type { LobbyPlace } from '../play-lobby';
import { failureText } from './failure-text';
import { PLACE_ID } from './hide-lobby.constants';
import type { JoinHideLobby, OpenHideLobby } from './hide-lobby.type';
import { playInLobby } from './play-in-lobby';

const createHideLobby = () => {
  const saved = createLobbyPlace(PLACE_ID);
  let live: { session: PlaySession; stop: (isLeaving: boolean) => void } | null = null;
  let turn = 0;

  const close = (isLeaving: boolean): void => {
    turn += 1;
    live?.stop(isLeaving);
    if (isLeaving) live?.session.leave();
    else live?.session.close();
    live = null;
  };

  const follow = (place: LobbyPlace, session: PlaySession): void => {
    const { status, members, isHost, failure, token, forgetToken } = session.state;
    const isOver = status === 'ended';
    useHideLobbyStore.setState({ status: isOver ? 'off' : status, isHost, players: members.map(({ displayName }) => displayName), failure: failure === null ? null : failureText(failure) });
    if (isOver || forgetToken) void saved.forget();
    else if (token !== null && token !== place.token) void saved.keep(Object.assign(place, { token }));
    if (isOver) close(false);
  };

  const connect = async (place: LobbyPlace, rules: HideRules | null): Promise<void> => {
    close(false);
    const mine = turn;
    useHideLobbyStore.setState({ ...HIDE_LOBBY_AT_REST, status: 'connecting', server: place.server, code: place.code });
    await whenCoreReady();
    const session = await joinLobby('seek', place);
    if (mine !== turn) {
      session.close();
      return;
    }
    const stopPlaying = playInLobby(session, place.name);
    const stopFollowing = session.subscribe(() => follow(place, session));
    live = { session, stop: (isLeaving) => { stopFollowing(); stopPlaying(isLeaving); } };
    if (rules !== null) hideAndSeek.open(rules);
    follow(place, session);
  };

  return {
    open: async ({ server, password, name, title, rules }: OpenHideLobby): Promise<void> => {
      useHideLobbyStore.setState({ ...HIDE_LOBBY_AT_REST, status: 'connecting', server });
      const opened = await openLobby({ server, password, title, play: 'seek', options: seekOptionsOf(rules) });
      if (opened.ok) await connect({ server, name, ...opened.lobby }, rules);
      else useHideLobbyStore.setState({ ...HIDE_LOBBY_AT_REST, failure: failureText(opened.failure) });
    },
    join: ({ server, code, name }: JoinHideLobby): Promise<void> => connect({ server, code, name }, null),
    resume: async (): Promise<void> => {
      const place = await saved.read();
      if (place !== null && live === null) await connect(place, null);
    },
    stop: (): void => {
      close(false);
      useHideLobbyStore.setState({ ...HIDE_LOBBY_AT_REST });
    },
    leave: (): void => {
      close(true);
      void saved.forget();
      useHideLobbyStore.setState({ ...HIDE_LOBBY_AT_REST });
    },
  };
};

const hideLobby = createHideLobby();

export { hideLobby };
