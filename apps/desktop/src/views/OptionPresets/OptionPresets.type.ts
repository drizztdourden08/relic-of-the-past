/* @layer renderer-components @kind types */
import type { OwnPreset, PresetDraft, PresetScope, PresetValues } from '@app/option-presets';

interface OptionPresetsProps {
  values: PresetValues;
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
  OptionPresetsProps, PresetBarProps, PresetDialogsProps, PresetQuestion, PresetShelf, PresetShelfParams, ReadyPreset,
};
