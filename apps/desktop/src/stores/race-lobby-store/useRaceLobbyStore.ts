/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { RaceLobbyStore } from './race-lobby-store.type';

const useRaceLobbyStore = create<RaceLobbyStore>()(() => ({ profileId: null, state: null, isFull: false }));

export { useRaceLobbyStore };
