/* @layer renderer-lib @kind logic */
import { whenCoreReady } from '@rotp/game-core';
import { PLAY_LOBBY_AT_REST, usePlayLobbyStore } from '@app/stores/play-lobby-store';
import { failureText } from './failure-text';
import { joinLobby } from './join-lobby';
import { createLobbyPlace } from './lobby-place';
import type { LifeSetup, LiveLobby, LobbyPlace, NewLobby } from './play-lobby.type';
import { openLobby } from './open-lobby';

const createLobbyLife = ({ play, placeId, start, refusalOf }: LifeSetup) => {
  const saved = createLobbyPlace(placeId);
  let live: LiveLobby | null = null;
  let turn = 0;

  const show = (part: Partial<ReturnType<typeof usePlayLobbyStore.getState>>): void => usePlayLobbyStore.setState({ ...PLAY_LOBBY_AT_REST, ...part });

  const close = (isLeaving: boolean): void => {
    turn += 1;
    live?.stop(isLeaving);
    if (isLeaving) live?.session.leave();
    else live?.session.close();
    live = null;
  };

  const leave = (): void => {
    if (live === null && usePlayLobbyStore.getState().play !== play) return;
    close(true);
    void saved.forget();
    show({});
  };

  const follow = (place: LobbyPlace, { session }: LiveLobby): void => {
    const { status, members, isHost, failure, token, forgetToken, setup } = session.state;
    const refusal = setup === null ? null : refusalOf(setup);
    if (refusal !== null) {
      leave();
      show({ failure: refusal });
      return;
    }
    const isOver = status === 'ended';
    usePlayLobbyStore.setState({ status: isOver ? 'off' : status, isHost, players: members.map(({ displayName }) => displayName), failure: failure === null ? null : failureText(failure) });
    if (isOver || forgetToken) void saved.forget();
    else if (token !== null && token !== place.token) void saved.keep(Object.assign(place, { token }));
    if (isOver) close(false);
  };

  const connect = async (place: LobbyPlace): Promise<boolean> => {
    close(false);
    const mine = turn;
    show({ play, status: 'connecting', server: place.server, code: place.code });
    await whenCoreReady();
    const session = await joinLobby(play, place);
    if (mine !== turn) {
      session.close();
      return false;
    }
    const stopPlaying = start(session, place.name);
    const lobby: LiveLobby = { session, stop: (isLeaving) => { stopFollowing(); stopPlaying(isLeaving); } };
    const stopFollowing = session.subscribe(() => follow(place, lobby));
    live = lobby;
    follow(place, lobby);
    return true;
  };

  return {
    open: async ({ name, ...lobby }: NewLobby): Promise<boolean> => {
      show({ play, status: 'connecting', server: lobby.server });
      const opened = await openLobby({ ...lobby, play });
      if (opened.ok) return connect({ server: lobby.server, name, ...opened.lobby });
      show({ failure: failureText(opened.failure) });
      return false;
    },
    join: ({ server, code, name }: Pick<LobbyPlace, 'server' | 'code' | 'name'>): Promise<boolean> => connect({ server, code, name }),
    resume: async (): Promise<void> => {
      const place = await saved.read();
      if (place !== null && live === null && usePlayLobbyStore.getState().play === null) await connect(place);
    },
    stop: (): void => {
      if (live === null) return;
      close(false);
      show({});
    },
    leave,
  };
};

export { createLobbyLife };
