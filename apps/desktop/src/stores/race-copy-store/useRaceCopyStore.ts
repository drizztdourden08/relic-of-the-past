/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { RaceCopyStore } from './race-copy-store.type';

const useRaceCopyStore = create<RaceCopyStore>()(() => ({ race: null }));

export { useRaceCopyStore };
