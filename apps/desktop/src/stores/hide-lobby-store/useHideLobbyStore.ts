/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { HIDE_LOBBY_AT_REST } from './hide-lobby-store.constants';
import type { HideLobbyStore } from './hide-lobby-store.type';

const useHideLobbyStore = create<HideLobbyStore>()(() => ({ ...HIDE_LOBBY_AT_REST }));

export { useHideLobbyStore };
