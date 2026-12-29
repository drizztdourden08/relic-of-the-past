/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { NOTHING_SHOWN } from './shown-toasts-store.constants';
import type { ShownToastsStore } from './shown-toasts-store.type';

const useShownToastsStore = create<ShownToastsStore>()(() => NOTHING_SHOWN);

export { useShownToastsStore };
