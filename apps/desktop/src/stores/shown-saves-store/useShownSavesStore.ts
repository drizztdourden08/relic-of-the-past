/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { ShownSavesStore } from './shown-saves-store.type';

const useShownSavesStore = create<ShownSavesStore>()(() => ({ shown: null, pictures: [] }));

export { useShownSavesStore };
