/* @layer renderer-lib @kind types */
import type { AppState } from '@drizztdourden08/brock-core';
import type { OptionValue } from '@rotp/randomizer';

type PresetScope = string;

type PresetValues = Readonly<Record<string, OptionValue>>;

interface OwnPreset {
  id: string;
  name: string;
  scope: PresetScope;
  values: PresetValues;
}

type PresetDraft = Omit<OwnPreset, 'id'>;

type PresetRead = { ok: true; preset: PresetDraft } | { ok: false };

interface OptionPresetsAppState extends AppState {
  optionPresets?: readonly OwnPreset[];
}

export type { OptionPresetsAppState, OwnPreset, PresetDraft, PresetRead, PresetScope, PresetValues };
