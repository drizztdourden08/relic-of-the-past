/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { ShownToastsStore } from './shown-toasts-store.type';

const useShownToastsStore = create<ShownToastsStore>()(() => ({ checks: [], notices: [] }));

export { useShownToastsStore };
