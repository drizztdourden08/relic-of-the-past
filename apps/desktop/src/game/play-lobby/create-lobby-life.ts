/* @layer renderer-lib @kind logic */
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { provenHosts } from '@app/home-link';
import { usePlayLobbyStore } from '@app/stores/play-lobby-store';
import { failureText } from './failure-text';
import { createLobbyLine } from './create-lobby-line';
import { createLobbyPlace } from './lobby-place';
import type { LifeSetup, LobbyPlace, LobbyPlan } from './play-lobby.type';
import { openLobby } from './open-lobby';
import { showLobby } from './show-lobby';

const createLobbyLife = ({ play, placeId, start, refusalOf }: LifeSetup) => {
  const saved = createLobbyPlace(placeId);
  const line = createLobbyLine({ play, start });

  const leave = (): void => {
    if (!line.isLive() && usePlayLobbyStore.getState().play !== play) return;
    line.close(true);
    provenHosts.forget(usePlayLobbyStore.getState().server);
    void saved.forget();
    showLobby.only({});
  };

  const follow = (place: LobbyPlace, session: PlaySession): void => {
    const { status, token, forgetToken, setup } = session.state;
    const refusal = setup === null ? null : refusalOf(setup);
    if (refusal !== null) {
      leave();
      showLobby.only({ failure: refusal });
      return;
    }
    const isOver = status === 'ended';
    showLobby.session(session);
    if (isOver || forgetToken) void saved.forget();
    else if (token !== null && token !== place.token) void saved.keep(Object.assign(place, { token }));
    if (!isOver) return;
    provenHosts.forget(place.server);
    line.close(false);
  };

  const connect = (place: LobbyPlace): Promise<boolean> => {
    line.close(false);
    showLobby.only({ play, status: 'connecting', server: place.server, code: place.code });
    return line.connect(place, (session) => follow(place, session));
  };

  return {
    open: async ({ name, ...lobby }: LobbyPlan): Promise<boolean> => {
      showLobby.only({ play, status: 'connecting', server: lobby.server });
      const opened = await openLobby({ ...lobby, play });
      if (opened.ok) return connect({ server: lobby.server, name, ...opened.lobby });
      showLobby.only({ failure: failureText(opened.failure) });
      return false;
    },
    join: ({ server, code, name }: Pick<LobbyPlace, 'server' | 'code' | 'name'>): Promise<boolean> => connect({ server, code, name }),
    resume: async (): Promise<void> => {
      const place = await saved.read();
      if (place !== null && !line.isLive() && usePlayLobbyStore.getState().play === null) await connect(place);
    },
    stop: (): void => {
      if (!line.isLive()) return;
      line.close(false);
      showLobby.only({});
    },
    leave,
  };
};

export { createLobbyLife };
