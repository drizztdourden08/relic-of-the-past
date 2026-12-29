/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { TogetherStore } from './together-store.type';

const useTogetherStore = create<TogetherStore>()(() => ({ share: null }));

export { useTogetherStore };
