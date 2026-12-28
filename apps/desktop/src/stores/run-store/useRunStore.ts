/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { RUN_STORE_AT_REST } from './run-store.constants';
import type { RunStore } from './run-store.type';

const useRunStore = create<RunStore>()(() => ({ ...RUN_STORE_AT_REST }));

export { useRunStore };
