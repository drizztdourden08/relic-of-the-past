/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { PLAY_LOBBY_AT_REST } from './play-lobby-store.constants';
import type { PlayLobbyStore } from './play-lobby-store.type';

const usePlayLobbyStore = create<PlayLobbyStore>()(() => ({ ...PLAY_LOBBY_AT_REST }));

export { usePlayLobbyStore };
