/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { DEFAULT_STARTUP_OPTIONS, readStartupOptions, writeStartupOptions } from '@app/startup-options';
import type { StartupOptionsStore } from './startup-options-store.type';

const useStartupOptionsStore = create<StartupOptionsStore>((set, get) => ({
  options: DEFAULT_STARTUP_OPTIONS,
  loaded: false,

  load: async () => {
    const options = await readStartupOptions();
    set({ options, loaded: true });
    return options;
  },

  patch: (change) => {
    const options = { ...get().options, ...change };
    set({ options });
    void writeStartupOptions(options);
  },
}));

export { useStartupOptionsStore };
