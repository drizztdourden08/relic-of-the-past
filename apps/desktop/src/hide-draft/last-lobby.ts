/* @layer renderer-app @kind logic */
import { LOBBY_KEY } from './hide-draft.constants';
import type { LobbyWho } from './hide-draft.type';

const NOBODY: LobbyWho = { server: '', name: '' };

const lastLobby = {
  read: (): LobbyWho => {
    try {
      const { server, name } = JSON.parse(localStorage.getItem(LOBBY_KEY) ?? 'null') as Partial<LobbyWho>;
      return { server: server ?? '', name: name ?? '' };
    } catch {
      return NOBODY;
    }
  },
  keep: ({ server, name }: LobbyWho): void => localStorage.setItem(LOBBY_KEY, JSON.stringify({ server, name })),
};

export { lastLobby };
