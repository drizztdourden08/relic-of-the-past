/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { ownPresetsState } from '@app/option-presets';
import type { OwnPreset } from '@app/option-presets';
import type { OptionPresetsStore } from './option-presets-store.type';

const useOptionPresetsStore = create<OptionPresetsStore>((set, get) => {
  const keep = (presets: readonly OwnPreset[]): void => {
    set({ presets });
    void ownPresetsState.write(presets);
  };
  return {
    presets: [],
    loaded: false,
    load: async () => {
      if (get().loaded) return;
      const presets = await ownPresetsState.read();
      set({ presets, loaded: true });
    },
    add: (draft) => {
      const preset = { ...draft, id: crypto.randomUUID() };
      keep([...get().presets, preset]);
      return preset;
    },
    rename: (id, name) => keep(get().presets.map((preset) => (preset.id === id ? { ...preset, name } : preset))),
    remove: (id) => keep(get().presets.filter((preset) => preset.id !== id)),
  };
});

export { useOptionPresetsStore };
