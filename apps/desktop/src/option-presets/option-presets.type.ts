/* @layer renderer-lib @kind types */
import type { AppState } from '@drizztdourden08/brock-core';
import type { OptionValue } from '@rotp/randomizer';

/** What a preset covers: the whole form, one tab of older options, or one setting block by its key. */
type PresetScope = string;

/** A preset the player made. It holds only what differs from the start values. */
interface OwnPreset {
  id: string;
  name: string;
  scope: PresetScope;
  values: Readonly<Record<string, OptionValue>>;
}

type PresetDraft = Omit<OwnPreset, 'id'>;

type PresetRead = { ok: true; preset: PresetDraft } | { ok: false };

interface OptionPresetsAppState extends AppState {
  optionPresets?: readonly OwnPreset[];
}

export type { OptionPresetsAppState, OwnPreset, PresetDraft, PresetRead, PresetScope };
