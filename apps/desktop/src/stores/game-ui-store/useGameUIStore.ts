/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { GameUIState } from '@rotp/game-data';
import type { GameUIStore } from './game-ui-store.type';
import { INITIAL_GAME_UI_STATE } from './game-ui-store.constants';
import { magicKnown } from './magic-known';

const useGameUIStore = create<GameUIStore>()((set) => ({
  ...INITIAL_GAME_UI_STATE,
  magicKnown: false,
  _setState: (state: GameUIState) => set((before) => ({ ...state, magicKnown: magicKnown(before, state) })),
}));

export { useGameUIStore };
