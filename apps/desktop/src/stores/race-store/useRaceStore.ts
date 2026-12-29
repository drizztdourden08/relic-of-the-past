/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { RACE_STORE_AT_REST } from './race-store.constants';
import type { RaceStore } from './race-store.type';

const useRaceStore = create<RaceStore>()(() => ({ ...RACE_STORE_AT_REST }));

export { useRaceStore };
