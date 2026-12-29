/* @layer renderer-stores @kind constants */
import type { HideLobbyStore } from './hide-lobby-store.type';

const HIDE_LOBBY_AT_REST: HideLobbyStore = { status: 'off', server: '', code: '', isHost: false, players: [], failure: null };

export { HIDE_LOBBY_AT_REST };
