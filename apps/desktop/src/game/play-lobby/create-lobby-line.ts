/* @layer renderer-lib @kind logic */
import type { PlaySession } from '@drizztdourden08/brock-randomizer/archipelago';
import { whenCoreReady } from '@rotp/game-core';
import { joinLobby } from './join-lobby';
import type { LifeSetup, LiveLobby, LobbyPlace } from './play-lobby.type';

const createLobbyLine = ({ play, start }: Pick<LifeSetup, 'play' | 'start'>) => {
  let live: LiveLobby | null = null;
  let turn = 0;

  const close = (isLeaving: boolean): void => {
    turn += 1;
    live?.stop(isLeaving);
    if (isLeaving) live?.session.leave();
    else live?.session.close();
    live = null;
  };

  return {
    isLive: (): boolean => live !== null,
    close,
    connect: async (place: LobbyPlace, follow: (session: PlaySession) => void): Promise<boolean> => {
      const mine = turn;
      await whenCoreReady();
      const session = await joinLobby(play, place);
      if (mine !== turn) {
        session.close();
        return false;
      }
      const stopPlaying = start(session, place.name);
      const stopFollowing = session.subscribe(() => follow(session));
      live = {
        session,
        stop: (isLeaving) => {
          stopFollowing();
          stopPlaying(isLeaving);
        },
      };
      follow(session);
      return true;
    },
  };
};

export { createLobbyLine };
