/* @layer renderer-components @kind logic */
import { LOBBY_KEY } from '../PlayLobby.constants';
import type { LobbyWho } from '../PlayLobby.type';

const lastLobby = {
  read: (): LobbyWho => {
    try {
      const { server, name } = JSON.parse(localStorage.getItem(LOBBY_KEY) ?? 'null') as Partial<LobbyWho>;
      return { server: server ?? '', name: name ?? '' };
    } catch {
      return { server: '', name: '' };
    }
  },
  keep: ({ server, name }: LobbyWho): void => localStorage.setItem(LOBBY_KEY, JSON.stringify({ server, name })),
};

export { lastLobby };
