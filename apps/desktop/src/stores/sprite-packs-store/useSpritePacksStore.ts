/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { SpritePacksState } from './sprite-packs-store.type';

const useSpritePacksStore = create<SpritePacksState>((set) => ({
  revision: 0,

  markChanged: () => set((state) => ({ revision: state.revision + 1 })),
}));

export { useSpritePacksStore };
