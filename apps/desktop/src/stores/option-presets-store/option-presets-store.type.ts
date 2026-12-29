/* @layer renderer-stores @kind types */
import type { OwnPreset, PresetDraft } from '@app/option-presets';

interface OptionPresetsStore {
  presets: readonly OwnPreset[];
  loaded: boolean;
  load: () => Promise<void>;
  add: (preset: PresetDraft) => OwnPreset;
  rename: (id: string, name: string) => void;
  remove: (id: string) => void;
}

export type { OptionPresetsStore };
