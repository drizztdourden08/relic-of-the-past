/* @layer renderer-stores @kind constants */
import type { PlayLobbyStore } from './play-lobby-store.type';

const PLAY_LOBBY_AT_REST: PlayLobbyStore = { play: null, status: 'off', server: '', code: '', isHost: false, players: [], failure: null };

export { PLAY_LOBBY_AT_REST };
