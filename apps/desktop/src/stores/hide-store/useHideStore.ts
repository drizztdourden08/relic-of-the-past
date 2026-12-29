/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { HIDE_STORE_AT_REST } from './hide-store.constants';
import type { HideStore } from './hide-store.type';

const useHideStore = create<HideStore>()(() => ({ ...HIDE_STORE_AT_REST }));

export { useHideStore };
