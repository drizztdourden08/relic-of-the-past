/* @layer renderer-components @kind types */
import type { OptionValue } from '@rotp/randomizer';
import type { OwnPreset, PresetDraft, PresetScope } from '@app/option-presets';

type PresetValues = Readonly<Record<string, OptionValue>>;

interface OptionPresetsProps {
  values: PresetValues;
  /** Left out for a seed that is already rolled: its options can be saved, not replaced. */
  onApply?: (values: PresetValues) => void;
}

interface ReadyPreset {
  id: string;
  label: string;
  help: string;
  values: PresetValues;
}

interface PresetBarProps extends OptionPresetsProps {
  scope: PresetScope;
  ready: readonly ReadyPreset[];
}

type PresetQuestion = { kind: 'save' } | { kind: 'rename'; preset: OwnPreset } | { kind: 'add' } | null;

interface PresetShelfParams extends OptionPresetsProps {
  scope: PresetScope;
}

interface PresetShelf {
  own: readonly OwnPreset[];
  loaded: boolean;
  copiedId: string | null;
  question: PresetQuestion;
  ask: (question: PresetQuestion) => void;
  isInUse: (values: PresetValues) => boolean;
  apply?: (values: PresetValues) => void;
  saveAs: (name: string) => void;
  add: (preset: PresetDraft) => void;
  rename: (id: string, name: string) => void;
  duplicate: (preset: OwnPreset) => void;
  copyText: (preset: OwnPreset) => void;
  saveFile: (preset: OwnPreset) => void;
  remove: (preset: OwnPreset) => void;
}

interface PresetDialogsProps {
  shelf: PresetShelf;
  scope: PresetScope;
}

export type {
  OptionPresetsProps, PresetBarProps, PresetDialogsProps, PresetQuestion, PresetShelf, PresetShelfParams, PresetValues, ReadyPreset,
};
